"use client";

import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { IMAGE_URLS } from "@/constants/images.constants";
import { SUPPORTED_CHAT_LANGUAGES } from "@/constants/languages.constants";
import { useCharacterLimitField } from "@/hooks/useCharacterLimitField";
import { getActiveScrapeSessionJob, getPersistedPendingScrapeUrl } from "@/lib/scrapeSessionState";
import { getSharedWidgetIconUrl, shouldApplyResolvedFavicon } from "@/lib/widgetIconAutofill";
import { cn } from "@/lib/utils";
import { useFetchSources } from "@/providers/webScraper";
import {
	HEADER_TITLE_MAX_LENGTH,
	INTRO_ACTION_TEXT_MAX_LENGTH,
	INTRO_MESSAGE_MAX_LENGTH,
	INTRO_TITLE_MAX_LENGTH,
	useCreateWidget,
	useUpdateWidget,
	useWidgetFavicon,
	useWidget,
	type WidgetConfig,
} from "@/providers/widget";
import { CheckCircle2, Loader2, MonitorCog, Palette, SlidersHorizontal } from "lucide-react";
import Image from "next/image";
import { useEffect, useMemo, useRef, useState } from "react";
import { toast } from "sonner";
import WidgetIconUploader from "./WidgetIconUploader";
import WidgetIconUploader2 from "./WidgetIconUploader2";

interface Step2WidgetCustomizationProps {
	onBack?: () => void;
	onNext?: () => void;
	mode?: "wizard" | "standalone";
}

type PreviewScreen = "intro" | "chat";

interface PreviewEventDetail {
	config: WidgetConfig;
	activeField?: string | null;
	previewScreen?: PreviewScreen;
}

const normalizeFloatingType = (value?: string): "small" | "compact" => {
	return value === "compact" ? "compact" : "small";
};

const serializeAllowedDomains = (domains?: string[]) => (domains && domains.length > 0 ? domains.join("\n") : "");

const parseAllowedDomains = (value: string) =>
	value
		.split(/\r?\n|,/)
		.map((domain) => domain.trim())
		.filter(Boolean);

const deriveWidgetNameFromUrl = (url?: string | null) => {
	if (!url) return "";

	try {
		const withProtocol = /^https?:\/\//i.test(url) ? url : `https://${url}`;
		const hostname = new URL(withProtocol).hostname.replace(/^www\./i, "").toLowerCase();
		const parts = hostname.split(".").filter(Boolean);
		if (parts.length === 0) return "";
		if (parts.length >= 3 && ["co", "com", "org", "net", "gov", "edu", "ac"].includes(parts[parts.length - 2])) {
			return parts[parts.length - 3] || "";
		}
		return parts.length >= 2 ? parts[parts.length - 2] : parts[0] || "";
	} catch {
		return "";
	}
};

const isGenericWidgetName = (value?: string | null) => {
	const normalized = (value || "").trim().toLowerCase();
	return (
		!normalized ||
		normalized === "my chatbot" ||
		normalized === "my-chatbot" ||
		normalized === "my chat widget" ||
		normalized === "my-chat-widget" ||
		normalized === "this business" ||
		normalized === "this-business" ||
		normalized === "website assistant" ||
		normalized === "website-assistant"
	);
};

const getNormalizedConfig = (source: WidgetConfig): WidgetConfig => {
	const primaryColor =
		source.primaryColor ||
		source.bannerColor ||
		source.userChatColor ||
		source.sendColor ||
		source.floatingBtn ||
		source.floatingBtnColor ||
		"#121212";
	const normalizedConfig: WidgetConfig = {
		...source,
		primaryColor,
		bannerColor: primaryColor,
		userChatColor: primaryColor,
		sendColor: primaryColor,
		floatingBtn: primaryColor,
		floatingType: normalizeFloatingType(source.floatingType),
		showBranding: true,
		enableSoundNotifications: false,
	};
	delete normalizedConfig.accentColor;
	delete normalizedConfig.floatingBtnColor;
	delete normalizedConfig.closeButtonColor;
	delete normalizedConfig.bannerTextParagraph;
	delete normalizedConfig.bannerTextParagraphColor;
	return normalizedConfig;
};

const hydrateDashboardConfig = (source: WidgetConfig, fallback: WidgetConfig): WidgetConfig => {
	const normalizedFloatingType = normalizeFloatingType(source.floatingType);
	const sharedIconUrl = source.logoIcon || source.bubbleIcon || fallback.logoIcon || fallback.bubbleIcon || "";

	return {
		...fallback,
		...source,
		primaryColor:
			source.primaryColor ||
			source.bannerColor ||
			source.userChatColor ||
			source.sendColor ||
			source.floatingBtn ||
			source.floatingBtnColor ||
			fallback.primaryColor,
		welcomeMessage: source.welcomeMessage || source.primaryText || fallback.welcomeMessage,
		headerTitle: source.headerTitle || source.bannerText || fallback.headerTitle,
		logoIcon: sharedIconUrl,
		bubbleIcon: sharedIconUrl,
		floatingType: normalizedFloatingType,
		introPrimaryButtonBackgroundColor:
			source.introPrimaryButtonBackgroundColor ||
			source.introPrimaryButtonColor ||
			fallback.introPrimaryButtonBackgroundColor,
		introSecondaryButtonBackgroundColor:
			source.introSecondaryButtonBackgroundColor ||
			source.introSecondaryButtonColor ||
			fallback.introSecondaryButtonBackgroundColor,
	};
};

const DEFAULT_DASHBOARD_WIDGET_CONFIG: WidgetConfig = {
	primaryColor: "#121212",
	textColor: "#1f2937",
	backgroundColor: "#ffffff",
	fontFamily: "system-ui, -apple-system, sans-serif",
	fontSize: "14px",
	borderRadius: "12px",
	welcomeMessage: "Hi! What can I help you with today?",
	placeholderText: "Type your message...",
	headerTitle: "Text Support",
	showBranding: true,
	enableSoundNotifications: true,
	theme: "light",
	defaultLanguage: "en",
	floatingType: "small",
	logoIcon: "",
	bubbleIcon: "",
	bannerTextColor: "#ffffff",
	botColor: "#ff6699",
	autoOpen: false,
	introTitle: "Witzo AI",
	introMessage: "We're ready to help. Ask anything, from quick questions to complex topics.",
	showQuickOptions: false,
	showIntroScreen: false,
	introHelpOptionOneText: "How Witzo works",
	introHelpOptionOneUrl: "",
	introHelpOptionTwoText: "Explore AI features",
	introHelpOptionTwoUrl: "",
	introPrimaryButtonText: "Let's Chat!",
	introPrimaryButtonColor: "#121212",
	introSecondaryButtonColor: "#f3f4f6",
	introPrimaryButtonBackgroundColor: "#121212",
	introSecondaryButtonBackgroundColor: "#f3f4f6",
};
const PREVIEW_EVENT = "witzo:dashboard-preview-config";

export default function DashboardCustomizationTabStep2({
	onBack,
	onNext,
	mode = "wizard",
}: Step2WidgetCustomizationProps) {
	const { data: widget, isLoading: isLoadingWidget } = useWidget();
	const { data: sourcesData, isLoading: isLoadingSources } = useFetchSources();
	const { mutate: createWidget, isPending: isCreating } = useCreateWidget();
	const { mutate: updateWidget, isPending: isUpdating } = useUpdateWidget();
	const [allowedDomainsInput, setAllowedDomainsInput] = useState("");
	const [config, setConfig] = useState<WidgetConfig>(DEFAULT_DASHBOARD_WIDGET_CONFIG);
	const [activeField, setActiveField] = useState<string>("headerTitle");
	const [activePreviewScreen, setActivePreviewScreen] = useState<PreviewScreen>("chat");
	const autoCreateAttemptedRef = useRef(false);
	const hasUserTouchedIconRef = useRef(false);
	const [isPreparingWidget, setIsPreparingWidget] = useState(false);
	const pendingTrainingUrl = getPersistedPendingScrapeUrl() ?? getActiveScrapeSessionJob()?.url ?? null;
	const websiteRootUrl = sourcesData?.websites?.[0]?.rootUrl ?? pendingTrainingUrl;
	const sharedIconUrl = getSharedWidgetIconUrl(config);
	const { data: resolvedFavicon } = useWidgetFavicon(websiteRootUrl, Boolean(websiteRootUrl && !sharedIconUrl));
	const autoGeneratedWidgetName = useMemo(
		() =>
			deriveWidgetNameFromUrl(websiteRootUrl) ||
			deriveWidgetNameFromUrl(widget?.installedDomain) ||
			deriveWidgetNameFromUrl(widget?.allowedDomains?.[0]) ||
			(isGenericWidgetName(widget?.widgetName) ? "" : widget?.widgetName) ||
			"website-assistant",
		[websiteRootUrl, widget?.allowedDomains, widget?.installedDomain, widget?.widgetName],
	);

	// Load existing widget config
	useEffect(() => {
		if (widget) {
			setAllowedDomainsInput(serializeAllowedDomains(widget.allowedDomains));
			setConfig((prev) => hydrateDashboardConfig(widget.widgetConfig || {}, prev));
		}
	}, [widget]);

	useEffect(() => {
		if (!shouldApplyResolvedFavicon(config, resolvedFavicon, hasUserTouchedIconRef.current)) {
			return;
		}

		setConfig((prev) => {
			if (getSharedWidgetIconUrl(prev)) {
				return prev;
			}

			return {
				...prev,
				logoIcon: resolvedFavicon.iconUrl || "",
				bubbleIcon: resolvedFavicon.iconUrl || "",
			};
		});
	}, [config, resolvedFavicon]);

	useEffect(() => {
		if (isLoadingWidget || isLoadingSources || widget || autoCreateAttemptedRef.current) {
			return;
		}

		autoCreateAttemptedRef.current = true;
		setIsPreparingWidget(true);

		createWidget(
			{
				widgetName: autoGeneratedWidgetName,
				allowedDomains: parseAllowedDomains(allowedDomainsInput),
				widgetConfig: getNormalizedConfig(config),
			},
			{
				onSuccess: () => {
					setIsPreparingWidget(false);
				},
				onError: () => {
					setIsPreparingWidget(false);
				},
			},
		);
	}, [allowedDomainsInput, autoGeneratedWidgetName, config, createWidget, isLoadingSources, isLoadingWidget, widget]);

	const handleConfigChange = (
		key: keyof WidgetConfig,
		value: unknown,
		field = String(key),
		previewScreen = activePreviewScreen,
	) => {
		setConfig((prev) => ({ ...prev, [key]: value }));
		setActiveField(field);
		setActivePreviewScreen(previewScreen);
	};

	const isQuickOptionsLocked = config.showIntroScreen !== false;

	const handleShowIntroScreenToggle = () => {
		setConfig((prev) => {
			const nextShowIntroScreen = prev.showIntroScreen === false ? true : false;
			return {
				...prev,
				showIntroScreen: nextShowIntroScreen,
				showQuickOptions: nextShowIntroScreen ? true : prev.showQuickOptions,
			};
		});
		setActiveField("showIntroScreen");
		setActivePreviewScreen("intro");
	};

	const handleShowQuickOptionsToggle = () => {
		if (isQuickOptionsLocked) {
			return;
		}
		handleConfigChange(
			"showQuickOptions",
			config.showQuickOptions === false ? true : false,
			"showQuickOptions",
			"intro",
		);
	};

	const handleSharedIconChange = (url: string) => {
		hasUserTouchedIconRef.current = true;
		setConfig((prev) => ({
			...prev,
			logoIcon: url,
			bubbleIcon: url,
		}));
		setActiveField("widgetIcon");
		setActivePreviewScreen("intro");
	};

	const handleUrlConfigChange = (key: keyof WidgetConfig, value: string) => {
		if (/^(data:|blob:|javascript:)/i.test(value.trim())) {
			toast.warning("Only http:// or https:// links are allowed.");
			return;
		}
		handleConfigChange(key, value, String(key), "intro");
	};

	const activateField = (field: string, previewScreen: PreviewScreen) => {
		setActiveField(field);
		setActivePreviewScreen(previewScreen);
	};

	const headerTitleField = useCharacterLimitField<HTMLInputElement>({
		fieldLabel: "Header Title",
		maxLength: HEADER_TITLE_MAX_LENGTH,
		value: String(config.headerTitle || ""),
		onValueChange: (value) => handleConfigChange("headerTitle", value, "headerTitle", "chat"),
		showHelperOnlyOnFocus: true,
		onFocus: () => activateField("headerTitle", "chat"),
	});

	const introTitleField = useCharacterLimitField<HTMLInputElement>({
		fieldLabel: "Intro Title",
		maxLength: INTRO_TITLE_MAX_LENGTH,
		value: String(config.introTitle || ""),
		onValueChange: (value) => handleConfigChange("introTitle", value, "introTitle", "intro"),
		showHelperOnlyOnFocus: true,
		onFocus: () => activateField("introTitle", "intro"),
	});

	const introMessageField = useCharacterLimitField<HTMLInputElement>({
		fieldLabel: "Intro Message",
		maxLength: INTRO_MESSAGE_MAX_LENGTH,
		value: String(config.introMessage || ""),
		onValueChange: (value) => handleConfigChange("introMessage", value, "introMessage", "intro"),
		showHelperOnlyOnFocus: true,
		onFocus: () => activateField("introMessage", "intro"),
	});

	useEffect(() => {
		if (config.showIntroScreen !== false && config.showQuickOptions === false) {
			setConfig((prev) => ({ ...prev, showQuickOptions: true }));
		}
	}, [config.showIntroScreen, config.showQuickOptions]);

	const introHelpOptionOneTextField = useCharacterLimitField<HTMLInputElement>({
		fieldLabel: "Quick Option 1 Text",
		maxLength: INTRO_ACTION_TEXT_MAX_LENGTH,
		value: String(config.introHelpOptionOneText || ""),
		onValueChange: (value) => handleConfigChange("introHelpOptionOneText", value, "introHelpOptionOneText", "intro"),
		showHelperOnlyOnFocus: true,
		onFocus: () => activateField("introHelpOptionOneText", "intro"),
	});

	const introHelpOptionTwoTextField = useCharacterLimitField<HTMLInputElement>({
		fieldLabel: "Quick Option 2 Text",
		maxLength: INTRO_ACTION_TEXT_MAX_LENGTH,
		value: String(config.introHelpOptionTwoText || ""),
		onValueChange: (value) => handleConfigChange("introHelpOptionTwoText", value, "introHelpOptionTwoText", "intro"),
		showHelperOnlyOnFocus: true,
		onFocus: () => activateField("introHelpOptionTwoText", "intro"),
	});

	useEffect(() => {
		window.dispatchEvent(
			new CustomEvent<PreviewEventDetail>(PREVIEW_EVENT, {
				detail: {
					config,
					activeField,
					previewScreen: activePreviewScreen,
				},
			}),
		);
	}, [activeField, activePreviewScreen, config]);

	const getFieldCardClass = (field: string) =>
		cn(
			"rounded-xl p-4 transition-all mt-2 duration-200",
			activeField === field
				? "border-[#FB9C87] bg-[linear-gradient(180deg,rgba(251,156,135,0.12)_0%,rgba(107,12,222,0.08)_100%)] shadow-[0_0_0_1px_rgba(251,156,135,0.18)]"
				: "",
		);

	const validateIntroScreenRequirements = () => {
		if (!config.showIntroScreen) {
			return true;
		}

		if (!config.showQuickOptions) {
			toast.error("Enable quick options when intro screen is turned on.");
			return false;
		}

		const missingFields: string[] = [];
		if (!String(config.introHelpOptionOneText || "").trim()) missingFields.push("Option 1 Text");
		if (!String(config.introHelpOptionOneUrl || "").trim()) missingFields.push("Option 1 Link");
		if (!String(config.introHelpOptionTwoText || "").trim()) missingFields.push("Option 2 Text");
		if (!String(config.introHelpOptionTwoUrl || "").trim()) missingFields.push("Option 2 Link");

		if (missingFields.length > 0) {
			toast.error(`Fill all intro quick options before saving: ${missingFields.join(", ")}`);
			return false;
		}

		return true;
	};

	const handleSave = () => {
		if (!validateIntroScreenRequirements()) {
			return;
		}

		const normalizedConfig = getNormalizedConfig(config);
		const widgetData = {
			widgetName: autoGeneratedWidgetName,
			allowedDomains: parseAllowedDomains(allowedDomainsInput),
			widgetConfig: normalizedConfig,
		};

		if (widget) {
			// Update existing widget
			updateWidget(widgetData, {
				onSuccess: () => {
					toast.success("Widget configuration updated successfully!");
				},
				onError: (error) => {
					toast.error(error.message || "Failed to update widget");
				},
			});
		} else {
			// Create new widget
			createWidget(widgetData, {
				onSuccess: () => {
					toast.success("Widget created successfully!");
				},
				onError: (error) => {
					toast.error(error.message || "Failed to create widget");
				},
			});
		}
	};

	const handleSaveAndNext = () => {
		if (!validateIntroScreenRequirements()) {
			return;
		}

		const normalizedConfig = getNormalizedConfig(config);
		const widgetData = {
			widgetName: autoGeneratedWidgetName,
			allowedDomains: parseAllowedDomains(allowedDomainsInput),
			widgetConfig: normalizedConfig,
		};

		if (widget) {
			updateWidget(widgetData, {
				onSuccess: () => {
					toast.success("Widget updated!");
					onNext?.();
				},
				onError: (error) => {
					toast.error(error.message || "Failed to update widget");
				},
			});
		} else {
			createWidget(widgetData, {
				onSuccess: () => {
					toast.success("Widget created!");
					onNext?.();
				},
				onError: (error) => {
					toast.error(error.message || "Failed to create widget");
				},
			});
		}
	};

	const isPending = isCreating || isUpdating || isPreparingWidget;
	const hasWidget = Boolean(widget);

	if (isLoadingWidget || isLoadingSources) {
		return (
			<div className="flex items-center justify-center min-h-100">
				<Loader2 className="h-8 w-8 animate-spin text-blue-600" />
				<span className="ml-3 text-gray-600">Loading widget configuration...</span>
			</div>
		);
	}

	return (
		<div className="w-full space-y-1">
			<div className="w-full">
				{/* Configuration Panel */}
				<div className="space-y-1 mb-20">
					<Accordion type="multiple" defaultValue={["basic", "appearance"]} className="space-y-4">
						{/* ---------------- Basic Settings ---------------- */}
						<AccordionItem value="basic" className="border px-4! shadow-[0px]! border-[#484848]/30 text-gray-medium">
							<AccordionTrigger className="hover:no-underline shadow-none! [&_svg_path]:!stroke-black">
								<div className="flex items-center gap-3">
									<MonitorCog strokeWidth={1} className="text-black" />
									<span className="text-lg font-normal text-black">Basic Settings</span>
								</div>
							</AccordionTrigger>

							<AccordionContent className="px-0">
								<div className="space-y-1">
									<div className="bg-black/5 rounded-[10px] px-4 py-3 w-full mx-auto">
										<p className="text-xs font-bold uppercase bg-linear-to-r from-[#7B09F8] to-[#F3464B] bg-clip-text text-transparent">
											Widget Name
										</p>
										<p className="mt-2 text-base text-black">{autoGeneratedWidgetName}</p>
										<p className="mt-1 text-sm text-black/70">Auto-generated from your trained website domain.</p>
									</div>

									<div className={getFieldCardClass("headerTitle")}>
										<Label htmlFor="headerTitle" variant="auth" className="text-black/90 font-normal">
											Header Title
										</Label>
										<Input
											id="headerTitle"
											value={config.headerTitle}
											{...headerTitleField.inputProps}
											className="mt-1 border border-[#484848]/30 text-black focus:outline-none focus:shadow-[0px] h-[45px]"
										/>
										{headerTitleField.showHelper ? (
											headerTitleField.isWarning ? (
												<p className="mt-2 text-xs mb-0! text-amber-400">{headerTitleField.helperText}</p>
											) : (
												<p className="mt-2 text-xs mb-0! text-gray-medium">{headerTitleField.helperText}</p>
											)
										) : null}
									</div>

									<div className={getFieldCardClass("welcomeMessage")}>
										<Label htmlFor="welcomeMessage" variant="auth" className="text-black/90 font-normal">
											First Chat Message
										</Label>
										<Textarea
											id="welcomeMessage"
											value={config.welcomeMessage}
											onFocus={() => activateField("welcomeMessage", "chat")}
											onChange={(e) => handleConfigChange("welcomeMessage", e.target.value, "welcomeMessage", "chat")}
											rows={4}
											className="mt-1 min-h-30 resize-y border border-[#484848]/30 bg-transparent text-black"
										/>
									</div>
									<div className="grid gap-4">
										<div className={getFieldCardClass("defaultLanguage")}>
											<Label htmlFor="defaultLanguage" variant="auth" className="text-black/90 font-normal">
												Default Language
											</Label>
											<select
												id="defaultLanguage"
												value={config.defaultLanguage || "en"}
												onFocus={() => activateField("defaultLanguage", "chat")}
												onChange={(e) =>
													handleConfigChange("defaultLanguage", e.target.value, "defaultLanguage", "chat")
												}
												className="mt-1 border border-[#484848]/30 h-10 w-full rounded-md px-3 text-sm focus:outline-none"
											>
												{SUPPORTED_CHAT_LANGUAGES.map((language) => (
													<option key={language.code} value={language.code}>
														{language.label}
													</option>
												))}
											</select>
										</div>
									</div>

									<div className={getFieldCardClass("widgetIcon")}>
										<Label variant="auth" className="text-black/90 font-normal">
											Widget Icon
										</Label>
										<div
											className="mt-1 border rounded-lg border-[#484848]/30"
											onMouseDown={() => activateField("widgetIcon", "intro")}
										>
											<WidgetIconUploader2
												value={sharedIconUrl}
												onChange={handleSharedIconChange}
												disabled={isPending}
											/>
										</div>
										{resolvedFavicon?.iconUrl && sharedIconUrl === resolvedFavicon.iconUrl ? (
											<p className="mt-2 text-xs text-black/60">
												We found your website favicon automatically. You can keep it or upload your own.
											</p>
										) : null}
									</div>
								</div>
							</AccordionContent>
						</AccordionItem>

						{/* ---------------- Appearance ---------------- */}
						<AccordionItem
							value="appearance"
							className="border px-6! shadow-[0px]! border-[#484848]/30 text-gray-medium "
						>
							<AccordionTrigger className="hover:no-underline shadow-none! [&_svg_path]:!stroke-black">
								<div className="flex items-center gap-3">
									<Palette strokeWidth={1} className="text-black" />
									<span className="text-lg font-normal text-black">Appearance</span>
								</div>
							</AccordionTrigger>

							<AccordionContent className="px-0 pb-6">
								<div className="grid grid-cols-1 md:grid-cols-2">
									{/* Primary Color */}
									<div className={getFieldCardClass("primaryColor")}>
										<Label variant="auth" className="text-black/90 font-normal text-sm">
											Primary Color
										</Label>
										<div className="flex gap-2 mt-1">
											<Input
												type="color"
												value={config.primaryColor}
												onFocus={() => activateField("primaryColor", "chat")}
												onChange={(e) => handleConfigChange("primaryColor", e.target.value, "primaryColor", "chat")}
												className="w-16 h-10 p-1 border border-[#484848]/30"
											/>
											<Input
												value={config.primaryColor}
												onFocus={() => activateField("primaryColor", "chat")}
												onChange={(e) => handleConfigChange("primaryColor", e.target.value, "primaryColor", "chat")}
												className="h-10 border border-[#484848]/30"
											/>
										</div>
									</div>

									{/* Header Text Color */}
									<div className={getFieldCardClass("bannerTextColor")}>
										<Label variant="auth" className="text-black/90 font-normal text-sm">
											Header Text Color
										</Label>
										<div className="flex gap-2 mt-1">
											<Input
												type="color"
												value={config.bannerTextColor || "#ffffff"}
												onFocus={() => activateField("bannerTextColor", "chat")}
												onChange={(e) =>
													handleConfigChange("bannerTextColor", e.target.value, "bannerTextColor", "chat")
												}
												className="w-16 h-10 p-1 border border-[#484848]/30"
											/>
											<Input
												value={config.bannerTextColor || "#ffffff"}
												onFocus={() => activateField("bannerTextColor", "chat")}
												onChange={(e) =>
													handleConfigChange("bannerTextColor", e.target.value, "bannerTextColor", "chat")
												}
												className="h-10 border border-[#484848]/30"
											/>
										</div>
									</div>

									{/* Intro Let's Chat Button Color */}
									<div className={getFieldCardClass("introPrimaryButtonBackgroundColor")}>
										<Label variant="auth" className="text-black/90 font-normal text-sm">
											Let&apos;s Chat Button Background Color
										</Label>
										<div className="flex gap-2 mt-1">
											<Input
												type="color"
												value={config.introPrimaryButtonBackgroundColor || config.introPrimaryButtonColor || "#121212"}
												onFocus={() => activateField("introPrimaryButtonBackgroundColor", "intro")}
												onChange={(e) =>
													handleConfigChange(
														"introPrimaryButtonBackgroundColor",
														e.target.value,
														"introPrimaryButtonBackgroundColor",
														"intro",
													)
												}
												className="w-16 h-10 p-1 border border-[#484848]/30"
											/>
											<Input
												value={config.introPrimaryButtonBackgroundColor || config.introPrimaryButtonColor || "#121212"}
												className="h-10 border border-[#484848]/30"
												onFocus={() => activateField("introPrimaryButtonBackgroundColor", "intro")}
												onChange={(e) =>
													handleConfigChange(
														"introPrimaryButtonBackgroundColor",
														e.target.value,
														"introPrimaryButtonBackgroundColor",
														"intro",
													)
												}
											/>
										</div>
									</div>
								</div>
							</AccordionContent>
						</AccordionItem>

						{/* ---------------- Advanced Options ---------------- */}
						<AccordionItem value="advanced" className="border px-6! shadow-[0px]! border-[#484848]/30 text-gray-medium">
							<AccordionTrigger className="hover:no-underline shadow-none! [&_svg_path]:stroke-black!">
								<div className="flex items-center gap-3">
									<SlidersHorizontal className="w-5 h-5 text-black/80" />
									<span className="text-lg font-normal text-black">Advanced Options</span>
								</div>
							</AccordionTrigger>

							<AccordionContent className="px-0 pb-6">
								<div className="space-y-0">
									<div className={getFieldCardClass("floatingType")}>
										<Label htmlFor="floatingType" variant="auth" className="text-black/90 font-normal">
											Floating Button Style
										</Label>
										<select
											id="floatingType"
											value={normalizeFloatingType(config.floatingType)}
											onFocus={() => activateField("floatingType", "intro")}
											onChange={(e) => handleConfigChange("floatingType", e.target.value, "floatingType", "intro")}
											className="mt-1 border border-[#484848]/30 text-black h-10 w-full rounded-md px-3 text-sm focus:outline-none"
										>
											<option value="small">Small (icon only)</option>
											<option value="compact">Compact (icon + label)</option>
										</select>
									</div>
									<div className={getFieldCardClass("introTitle")}>
										<Label htmlFor="introTitle" variant="auth" className="text-black/90 font-normal">
											Intro Title
										</Label>
										<Input
											id="introTitle"
											value={config.introTitle || ""}
											{...introTitleField.inputProps}
											className="mt-1 border border-[#484848]/30 h-10 text-black"
											placeholder="Witzo AI"
										/>
										{introTitleField.showHelper ? (
											introTitleField.isWarning ? (
												<p className="mt-2 text-xs text-amber-400">{introTitleField.helperText}</p>
											) : (
												<p className="mt-2 text-xs text-gray-medium">{introTitleField.helperText}</p>
											)
										) : null}
									</div>

									<div className={getFieldCardClass("introMessage")}>
										<Label htmlFor="introMessage" variant="auth" className="text-black/90 font-normal">
											Intro Message
										</Label>
										<Input
											id="introMessage"
											value={config.introMessage || ""}
											{...introMessageField.inputProps}
											className="mt-1 border border-[#484848]/30 text-black h-10"
											placeholder="We're ready to help. Ask anything..."
										/>
										{introMessageField.showHelper ? (
											introMessageField.isWarning ? (
												<p className="mt-2 text-xs mb-0! text-amber-400">{introMessageField.helperText}</p>
											) : (
												<p className="mt-2 text-xs mb-0! text-gray-medium">{introMessageField.helperText}</p>
											)
										) : null}
									</div>

									<div className="rounded-xl border w-[96%] mx-auto mt-3 border-black/10 py-4">
										<div className="px-4 border-b border-black/10">
											<p className="text-base font-medium text-black">Intro Screen Actions</p>
											<p className="mt-1 text-sm text-black/80">
												These settings control the first screen visitors see before chat starts.
											</p>
										</div>

										<div className="p-3">
											<div className={getFieldCardClass("showQuickOptions")}>
												<div className="flex items-center justify-between pt-1">
													<div>
														<Label
															htmlFor="showQuickOptions"
															variant="auth"
															className="text-black text-lg! font-normal"
														>
															Show quick options
														</Label>
														<p className="mt-1 text-sm text-black/80">Display help link buttons on the intro screen.</p>
													</div>
													<button
														id="showQuickOptions"
														role="switch"
														aria-checked={config.showQuickOptions !== false ? "true" : "false"}
														aria-disabled={isQuickOptionsLocked ? "true" : "false"}
														onClick={handleShowQuickOptionsToggle}
														disabled={isQuickOptionsLocked}
														className={`relative inline-flex h-6 w-11 items-center rounded-full transition-colors focus:outline-none ${config.showQuickOptions !== false ? "bg-linear-to-r from-[#490899] to-[#d32522]" : "bg-gray-medium/50"} ${isQuickOptionsLocked ? "cursor-not-allowed opacity-70" : "cursor-pointer"}`}
													>
														<span
															className={`inline-block h-4 w-4 transform rounded-full bg-white shadow transition-transform ${config.showQuickOptions !== false ? "translate-x-6" : "translate-x-1"}`}
														/>
													</button>
												</div>
											</div>

											{config.showQuickOptions !== false && (
												<>
													<div className="grid gap-4 md:grid-cols-2">
														<div className={getFieldCardClass("introHelpOptionOneText")}>
															<Label
																htmlFor="introHelpOptionOneText"
																variant="auth"
																className="text-black/90  font-normal"
															>
																Quick Option 1 Text
															</Label>
															<Input
																id="introHelpOptionOneText"
																value={config.introHelpOptionOneText || ""}
																{...introHelpOptionOneTextField.inputProps}
																className="mt-1 border border-[#484848]/30 h-10"
																placeholder="How Witzo works"
															/>
															{introHelpOptionOneTextField.showHelper ? (
																introHelpOptionOneTextField.isWarning ? (
																	<p className="mt-2 text-xs text-amber-400">
																		{introHelpOptionOneTextField.helperText}
																	</p>
																) : (
																	<p className="mt-2 text-xs text-gray-medium">
																		{introHelpOptionOneTextField.helperText}
																	</p>
																)
															) : null}
														</div>
														<div className={getFieldCardClass("introHelpOptionOneUrl")}>
															<Label
																htmlFor="introHelpOptionOneUrl"
																variant="auth"
																className="text-black/90 font-normal"
															>
																Quick Option 1 Link
															</Label>
															<Input
																id="introHelpOptionOneUrl"
																type="text"
																value={config.introHelpOptionOneUrl || ""}
																onFocus={() => activateField("introHelpOptionOneUrl", "intro")}
																onChange={(e) => handleUrlConfigChange("introHelpOptionOneUrl", e.target.value)}
																className="mt-1 border border-[#484848]/30 h-10"
																placeholder="https://example.com/how-it-works"
															/>
														</div>
													</div>
													<div className="grid gap-4 md:grid-cols-2">
														<div className={getFieldCardClass("introHelpOptionTwoText")}>
															<Label
																htmlFor="introHelpOptionTwoText"
																variant="auth"
																className="text-black/90 font-normal"
															>
																Quick Option 2 Text
															</Label>
															<Input
																id="introHelpOptionTwoText"
																value={config.introHelpOptionTwoText || ""}
																{...introHelpOptionTwoTextField.inputProps}
																className="mt-1 border border-[#484848]/30 h-10"
																placeholder="Explore AI features"
															/>
															{introHelpOptionTwoTextField.showHelper ? (
																introHelpOptionTwoTextField.isWarning ? (
																	<p className="mt-2 text-xs text-amber-400">
																		{introHelpOptionTwoTextField.helperText}
																	</p>
																) : (
																	<p className="mt-2 text-xs text-gray-medium">
																		{introHelpOptionTwoTextField.helperText}
																	</p>
																)
															) : null}
														</div>
														<div className={getFieldCardClass("introHelpOptionTwoUrl")}>
															<Label
																htmlFor="introHelpOptionTwoUrl"
																variant="auth"
																className="text-black/90 font-normal"
															>
																Quick Option 2 Link
															</Label>
															<Input
																id="introHelpOptionTwoUrl"
																type="text"
																value={config.introHelpOptionTwoUrl || ""}
																onFocus={() => activateField("introHelpOptionTwoUrl", "intro")}
																onChange={(e) => handleUrlConfigChange("introHelpOptionTwoUrl", e.target.value)}
																className="mt-1 border border-[#484848]/30 h-10"
																placeholder="https://example.com/features"
															/>
														</div>
													</div>
												</>
											)}

											<div className={getFieldCardClass("autoOpen")}>
												<div className="flex items-center justify-between pt-1">
													<div>
														<Label htmlFor="autoOpen" variant="auth" className="text-black text-lg! font-normal">
															Auto-open widget on load
														</Label>
														<p className="mt-1 text-sm text-black/80">
															Keep the intro screen visible automatically when the widget opens.
														</p>
													</div>
													<button
														id="autoOpen"
														role="switch"
														aria-checked={config.autoOpen ? "true" : "false"}
														onClick={() => handleConfigChange("autoOpen", !config.autoOpen, "autoOpen", "intro")}
														className={`relative cursor-pointer inline-flex h-6 w-11 items-center rounded-full transition-colors focus:outline-none ${config.autoOpen ? "bg-linear-to-r from-[#490899] to-[#d32522]" : "bg-gray-medium/50"}`}
													>
														<span
															className={`inline-block h-4 w-4 transform rounded-full bg-white shadow transition-transform ${config.autoOpen ? "translate-x-6" : "translate-x-1"}`}
														/>
													</button>
												</div>
											</div>

											<div className={getFieldCardClass("showIntroScreen")}>
												<div className="flex items-center justify-between pt-1">
													<div>
														<Label htmlFor="showIntroScreen" variant="auth" className="text-black text-lg! font-normal">
															Show intro screen
														</Label>
														<p className="mt-1 text-sm text-black/80">
															When off, widget opens directly to the chat view.
														</p>
													</div>
													<button
														id="showIntroScreen"
														role="switch"
														aria-checked={config.showIntroScreen !== false ? "true" : "false"}
														onClick={handleShowIntroScreenToggle}
														className={`relative cursor-pointer inline-flex h-6 w-11 items-center rounded-full transition-colors focus:outline-none ${config.showIntroScreen !== false ? "bg-linear-to-r from-[#490899] to-[#d32522]" : "bg-gray-medium/50"}`}
													>
														<span
															className={`inline-block h-4 w-4 transform rounded-full bg-white shadow transition-transform ${config.showIntroScreen !== false ? "translate-x-6" : "translate-x-1"}`}
														/>
													</button>
												</div>
											</div>
										</div>
									</div>
								</div>
							</AccordionContent>
						</AccordionItem>
					</Accordion>

					{/* Navigation Buttons */}

					<div className="absolute bottom-0 right-0 w-full">
						{mode === "wizard" ? (
							<div className="w-full flex">
								<Button
									onClick={handleSaveAndNext}
									disabled={isPending}
									className="w-full rounded-[0]! border-[0px]!"
									variant="default"
								>
									<span className="z-20 relative flex">
										{isPending ? (
											<>
												<Loader2 className="mr-2 h-5 w-5 animate-spin" />
												Saving...
											</>
										) : (
											<>
												{hasWidget ? "Save & Continue" : "Create & Continue"}
												<CheckCircle2 className="ml-2 h-5 w-5" />
											</>
										)}
									</span>
								</Button>
							</div>
						) : (
							<div className="flex justify-end pt-4 border-t">
								<Button onClick={handleSave} disabled={isPending} variant={"next_step_button"}>
									{isPending ? (
										<>
											<Loader2 className="mr-2 h-5 w-5 animate-spin" />
											Saving...
										</>
									) : (
										<>{hasWidget ? "Update Configuration" : "Create Widget"}</>
									)}
								</Button>
							</div>
						)}
					</div>
				</div>
			</div>
		</div>
	);
}
