"use client";

import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { IMAGE_URLS } from "@/constants/images.constants";
import { useCharacterLimitField } from "@/hooks/useCharacterLimitField";
import { cn } from "@/lib/utils";
import { SUPPORTED_CHAT_LANGUAGES } from "@/constants/languages.constants";
import {
	ALLOWED_DOMAINS_INPUT_MAX_LENGTH,
	HEADER_TITLE_MAX_LENGTH,
	INTRO_ACTION_TEXT_MAX_LENGTH,
	INTRO_MESSAGE_MAX_LENGTH,
	INTRO_TITLE_MAX_LENGTH,
	PLACEHOLDER_TEXT_MAX_WORDS,
	useCreateWidget,
	useUpdateWidget,
	useWidget,
	type WidgetConfig,
} from "@/providers/widget";
import { useFetchSources } from "@/providers/webScraper";
import { ArrowLeft, CheckCircle2, Loader2 } from "lucide-react";
import Image from "next/image";
import { useEffect, useMemo, useRef, useState } from "react";
import { toast } from "sonner";
import WidgetIconUploader from "./WidgetIconUploader";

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
		const hostname = new URL(url).hostname.replace(/^www\./i, "");
		const [rootLabel = ""] = hostname.split(".");
		return rootLabel.trim().toLowerCase();
	} catch {
		return "";
	}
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
	welcomeMessage: "**Hello! To assist you better**, may i have your full name ?",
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
	autoOpen: true,
	introTitle: "Witzo AI",
	introMessage: "We're ready to help. Ask anything, from quick questions to complex topics.",
	introHelpOptionOneText: "How Witzo works",
	introHelpOptionOneUrl: "",
	introHelpOptionTwoText: "Explore AI features",
	introHelpOptionTwoUrl: "",
	introPrimaryButtonText: "Let's Chat!",
	introSecondaryButtonText: "Just browsing",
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
	const [isPreparingWidget, setIsPreparingWidget] = useState(false);
	const websiteRootUrl = sourcesData?.websites?.[0]?.rootUrl ?? null;
	const autoGeneratedWidgetName = useMemo(
		() => deriveWidgetNameFromUrl(websiteRootUrl) || widget?.widgetName || "my-chatbot",
		[websiteRootUrl, widget?.widgetName],
	);

	// Load existing widget config
	useEffect(() => {
		if (widget) {
			setAllowedDomainsInput(serializeAllowedDomains(widget.allowedDomains));
			setConfig((prev) => hydrateDashboardConfig(widget.widgetConfig || {}, prev));
		}
	}, [widget]);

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

	const handleSharedIconChange = (url: string) => {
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

	const allowedDomainsField = useCharacterLimitField<HTMLTextAreaElement>({
		fieldLabel: "Allowed Domains",
		maxLength: ALLOWED_DOMAINS_INPUT_MAX_LENGTH,
		value: allowedDomainsInput,
		onValueChange: setAllowedDomainsInput,
	});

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

	const placeholderTextField = useCharacterLimitField<HTMLInputElement>({
		fieldLabel: "Placeholder Text",
		maxLength: PLACEHOLDER_TEXT_MAX_WORDS,
		value: String(config.placeholderText || ""),
		onValueChange: (value) => handleConfigChange("placeholderText", value, "placeholderText", "chat"),
		limitType: "words",
		showHelperOnlyOnFocus: true,
		onFocus: () => activateField("placeholderText", "chat"),
	});

	const introPrimaryButtonTextField = useCharacterLimitField<HTMLInputElement>({
		fieldLabel: "Let's Chat Button Text",
		maxLength: INTRO_ACTION_TEXT_MAX_LENGTH,
		value: String(config.introPrimaryButtonText || ""),
		onValueChange: (value) => handleConfigChange("introPrimaryButtonText", value, "introPrimaryButtonText", "intro"),
		showHelperOnlyOnFocus: true,
		onFocus: () => activateField("introPrimaryButtonText", "intro"),
	});

	const introSecondaryButtonTextField = useCharacterLimitField<HTMLInputElement>({
		fieldLabel: "Just Browsing Button Text",
		maxLength: INTRO_ACTION_TEXT_MAX_LENGTH,
		value: String(config.introSecondaryButtonText || ""),
		onValueChange: (value) =>
			handleConfigChange("introSecondaryButtonText", value, "introSecondaryButtonText", "intro"),
		showHelperOnlyOnFocus: true,
		onFocus: () => activateField("introSecondaryButtonText", "intro"),
	});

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
			"rounded-[8px] border p-4 transition-all duration-200",
			activeField === field
				? "border-[#FB9C87] bg-[linear-gradient(180deg,rgba(251,156,135,0.12)_0%,rgba(107,12,222,0.08)_100%)] shadow-[0_0_0_1px_rgba(251,156,135,0.18)]"
				: "border-[#484848] bg-black/30",
		);

	const handleSave = () => {
		if (allowedDomainsField.error) {
			toast.error(allowedDomainsField.error);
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
		if (allowedDomainsField.error) {
			toast.error(allowedDomainsField.error);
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
			<div className="flex items-center justify-center min-h-[400px]">
				<Loader2 className="h-8 w-8 animate-spin text-blue-600" />
				<span className="ml-3 text-gray-600">Loading widget configuration...</span>
			</div>
		);
	}

	return (
		<div className="w-full space-y-6">
			<div className="w-full">
				{/* Configuration Panel */}
				<div className="space-y-6 mb-20">
					<Accordion type="multiple" defaultValue={["basic", "appearance"]} className="space-y-4">
						{/* ---------------- Basic Settings ---------------- */}
						<AccordionItem value="basic" className="border border-[#484848] text-gray-medium hover:shadow-white/20">
							<AccordionTrigger className="hover:no-underline !shadow-none ">
								<div className="flex items-center gap-3">
									<Image src={IMAGE_URLS.BASIC_SETTINGS} alt="Basic Settings" width={20} height={20} />
									<span className="text-lg font-normal text-white">Basic Settings</span>
								</div>
							</AccordionTrigger>

							<AccordionContent className="px-0 pb-6 ">
								<div className="space-y-4">
									<div className="rounded-[8px] border border-[#484848] bg-white/5 px-4 py-3">
										<p className="text-xs uppercase tracking-[0.18em] text-[#FB9C87]">Widget Name</p>
										<p className="mt-2 text-base text-white">{autoGeneratedWidgetName}</p>
										<p className="mt-1 text-xs text-gray-medium">Auto-generated from your trained website domain.</p>
									</div>

									<div className="rounded-[8px] border border-[#484848] bg-white/5 px-4 py-3">
										<Label htmlFor="allowedDomains" variant="auth" className="text-white/90 font-normal">
											Allowed Domains
										</Label>
										<Textarea
											id="allowedDomains"
											value={allowedDomainsInput}
											{...allowedDomainsField.inputProps}
											rows={4}
											className="mt-2 min-h-[110px] resize-y border border-[#484848] bg-transparent text-white"
											placeholder={"example.com\nsub.example.com\n*.example.com"}
										/>
										{allowedDomainsField.isWarning ? (
											<p className="mt-2 text-xs text-amber-400">{allowedDomainsField.helperText}</p>
										) : (
											<p className="mt-2 text-xs text-gray-medium">
												Leave empty to allow the widget on any website. Add one domain per line or comma-separated.{" "}
												{allowedDomainsField.helperText}
											</p>
										)}
									</div>

									<div className={getFieldCardClass("headerTitle")}>
										<Label htmlFor="headerTitle" variant="auth" className="text-white/90 font-normal">
											Header Title
										</Label>
										<Input
											id="headerTitle"
											value={config.headerTitle}
											{...headerTitleField.inputProps}
											className="mt-1 border border-[#484848]"
										/>
										{headerTitleField.showHelper ? (
											headerTitleField.isWarning ? (
												<p className="mt-2 text-xs text-amber-400">{headerTitleField.helperText}</p>
											) : (
												<p className="mt-2 text-xs text-gray-medium">{headerTitleField.helperText}</p>
											)
										) : null}
									</div>

									<div className={getFieldCardClass("introTitle")}>
										<Label htmlFor="introTitle" variant="auth" className="text-white/90 font-normal">
											Intro Title
										</Label>
										<Input
											id="introTitle"
											value={config.introTitle || ""}
											{...introTitleField.inputProps}
											className="mt-1 border border-[#484848] h-10"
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
										<Label htmlFor="introMessage" variant="auth" className="text-white/90 font-normal">
											Intro Message
										</Label>
										<Input
											id="introMessage"
											value={config.introMessage || ""}
											{...introMessageField.inputProps}
											className="mt-1 border border-[#484848] h-10"
											placeholder="We're ready to help. Ask anything..."
										/>
										{introMessageField.showHelper ? (
											introMessageField.isWarning ? (
												<p className="mt-2 text-xs text-amber-400">{introMessageField.helperText}</p>
											) : (
												<p className="mt-2 text-xs text-gray-medium">{introMessageField.helperText}</p>
											)
										) : null}
									</div>

									<div className={getFieldCardClass("welcomeMessage")}>
										<Label htmlFor="welcomeMessage" variant="auth" className="text-white/90 font-normal">
											First Chat Message
										</Label>
										<Textarea
											id="welcomeMessage"
											value={config.welcomeMessage}
											onFocus={() => activateField("welcomeMessage", "chat")}
											onChange={(e) => handleConfigChange("welcomeMessage", e.target.value, "welcomeMessage", "chat")}
											rows={4}
											className="mt-1 min-h-[120px] resize-y border border-[#484848] bg-transparent text-white"
										/>
									</div>

									<div className={getFieldCardClass("placeholderText")}>
										<Label htmlFor="placeholderText" variant="auth" className="text-white/90 font-normal">
											Placeholder Text
										</Label>
										<Input
											id="placeholderText"
											value={config.placeholderText}
											{...placeholderTextField.inputProps}
											className="mt-1 border border-[#484848]"
										/>
										{placeholderTextField.showHelper ? (
											placeholderTextField.isWarning ? (
												<p className="mt-2 text-xs text-amber-400">{placeholderTextField.helperText}</p>
											) : (
												<p className="mt-2 text-xs text-gray-medium">{placeholderTextField.helperText}</p>
											)
										) : null}
									</div>

									<div className="grid gap-4 md:grid-cols-2">
										<div className={getFieldCardClass("defaultLanguage")}>
											<Label htmlFor="defaultLanguage" variant="auth" className="text-white/90 font-normal">
												Default Language
											</Label>
											<select
												id="defaultLanguage"
												value={config.defaultLanguage || "en"}
												onFocus={() => activateField("defaultLanguage", "chat")}
												onChange={(e) =>
													handleConfigChange("defaultLanguage", e.target.value, "defaultLanguage", "chat")
												}
												className="mt-1 border border-[#484848] h-10 w-full rounded-md px-3 text-sm focus:outline-none"
											>
												{SUPPORTED_CHAT_LANGUAGES.map((language) => (
													<option key={language.code} value={language.code}>
														{language.label}
													</option>
												))}
											</select>
										</div>

										<div className={getFieldCardClass("floatingType")}>
											<Label htmlFor="floatingType" variant="auth" className="text-white/90 font-normal">
												Floating Button Style
											</Label>
											<select
												id="floatingType"
												value={normalizeFloatingType(config.floatingType)}
												onFocus={() => activateField("floatingType", "intro")}
												onChange={(e) => handleConfigChange("floatingType", e.target.value, "floatingType", "intro")}
												className="mt-1 border border-[#484848] h-10 w-full rounded-md px-3 text-sm focus:outline-none"
											>
												<option value="small">Small (icon only)</option>
												<option value="compact">Compact (icon + label)</option>
											</select>
										</div>
									</div>

									<div className={getFieldCardClass("widgetIcon")}>
										<Label variant="auth" className="text-white/90 font-normal">
											Widget Icon
										</Label>
										<div
											className="mt-1 border rounded-lg border-[#484848]"
											onMouseDown={() => activateField("widgetIcon", "intro")}
										>
											<WidgetIconUploader
												value={config.logoIcon || config.bubbleIcon || ""}
												onChange={handleSharedIconChange}
												disabled={isPending}
											/>
										</div>
									</div>

									<div className="rounded-[8px] border border-[#484848] bg-black/20 p-4">
										<p className="text-sm font-medium text-white">Intro Screen Actions</p>
										<p className="mt-1 text-xs text-gray-medium">
											These settings control the first screen visitors see before chat starts.
										</p>

										<div className="mt-4 space-y-4">
											<div className={getFieldCardClass("introPrimaryButtonText")}>
												<Label htmlFor="introPrimaryButtonText" variant="auth" className="text-white/90 font-normal">
													Let&apos;s Chat Button Text
												</Label>
												<Input
													id="introPrimaryButtonText"
													value={config.introPrimaryButtonText || ""}
													{...introPrimaryButtonTextField.inputProps}
													className="mt-1 border border-[#484848] h-10"
													placeholder="Let's Chat!"
												/>
												{introPrimaryButtonTextField.showHelper ? (
													introPrimaryButtonTextField.isWarning ? (
														<p className="mt-2 text-xs text-amber-400">{introPrimaryButtonTextField.helperText}</p>
													) : (
														<p className="mt-2 text-xs text-gray-medium">{introPrimaryButtonTextField.helperText}</p>
													)
												) : null}
											</div>

											<div className={getFieldCardClass("introSecondaryButtonText")}>
												<Label htmlFor="introSecondaryButtonText" variant="auth" className="text-white/90 font-normal">
													Just Browsing Button Text
												</Label>
												<Input
													id="introSecondaryButtonText"
													value={config.introSecondaryButtonText || ""}
													{...introSecondaryButtonTextField.inputProps}
													className="mt-1 border border-[#484848] h-10"
													placeholder="Just browsing"
												/>
												{introSecondaryButtonTextField.showHelper ? (
													introSecondaryButtonTextField.isWarning ? (
														<p className="mt-2 text-xs text-amber-400">{introSecondaryButtonTextField.helperText}</p>
													) : (
														<p className="mt-2 text-xs text-gray-medium">{introSecondaryButtonTextField.helperText}</p>
													)
												) : null}
											</div>

											<div className="grid gap-4 md:grid-cols-2">
												<div className={getFieldCardClass("introHelpOptionOneText")}>
													<Label htmlFor="introHelpOptionOneText" variant="auth" className="text-white/90 font-normal">
														Quick Option 1 Text
													</Label>
													<Input
														id="introHelpOptionOneText"
														value={config.introHelpOptionOneText || ""}
														{...introHelpOptionOneTextField.inputProps}
														className="mt-1 border border-[#484848] h-10"
														placeholder="How Witzo works"
													/>
													{introHelpOptionOneTextField.showHelper ? (
														introHelpOptionOneTextField.isWarning ? (
															<p className="mt-2 text-xs text-amber-400">{introHelpOptionOneTextField.helperText}</p>
														) : (
															<p className="mt-2 text-xs text-gray-medium">{introHelpOptionOneTextField.helperText}</p>
														)
													) : null}
												</div>

												<div className={getFieldCardClass("introHelpOptionOneUrl")}>
													<Label htmlFor="introHelpOptionOneUrl" variant="auth" className="text-white/90 font-normal">
														Quick Option 1 Link
													</Label>
													<Input
														id="introHelpOptionOneUrl"
														type="url"
														value={config.introHelpOptionOneUrl || ""}
														onFocus={() => activateField("introHelpOptionOneUrl", "intro")}
														onChange={(e) => handleUrlConfigChange("introHelpOptionOneUrl", e.target.value)}
														className="mt-1 border border-[#484848] h-10"
														placeholder="https://example.com/how-it-works"
													/>
												</div>
											</div>

											<div className="grid gap-4 md:grid-cols-2">
												<div className={getFieldCardClass("introHelpOptionTwoText")}>
													<Label htmlFor="introHelpOptionTwoText" variant="auth" className="text-white/90 font-normal">
														Quick Option 2 Text
													</Label>
													<Input
														id="introHelpOptionTwoText"
														value={config.introHelpOptionTwoText || ""}
														{...introHelpOptionTwoTextField.inputProps}
														className="mt-1 border border-[#484848] h-10"
														placeholder="Explore AI features"
													/>
													{introHelpOptionTwoTextField.showHelper ? (
														introHelpOptionTwoTextField.isWarning ? (
															<p className="mt-2 text-xs text-amber-400">{introHelpOptionTwoTextField.helperText}</p>
														) : (
															<p className="mt-2 text-xs text-gray-medium">{introHelpOptionTwoTextField.helperText}</p>
														)
													) : null}
												</div>

												<div className={getFieldCardClass("introHelpOptionTwoUrl")}>
													<Label htmlFor="introHelpOptionTwoUrl" variant="auth" className="text-white/90 font-normal">
														Quick Option 2 Link
													</Label>
													<Input
														id="introHelpOptionTwoUrl"
														type="url"
														value={config.introHelpOptionTwoUrl || ""}
														onFocus={() => activateField("introHelpOptionTwoUrl", "intro")}
														onChange={(e) => handleUrlConfigChange("introHelpOptionTwoUrl", e.target.value)}
														className="mt-1 border border-[#484848] h-10"
														placeholder="https://example.com/features"
													/>
												</div>
											</div>

											<div className={getFieldCardClass("autoOpen")}>
												<div className="flex items-center justify-between pt-1">
													<div>
														<Label htmlFor="autoOpen" variant="auth" className="text-white/90 font-normal">
															Auto-open widget on load
														</Label>
														<p className="mt-1 text-xs text-gray-medium">
															Keep the intro screen visible automatically when the widget opens.
														</p>
													</div>
													<button
														id="autoOpen"
														role="switch"
														aria-checked={config.autoOpen ? "true" : "false"}
														onClick={() => handleConfigChange("autoOpen", !config.autoOpen, "autoOpen", "intro")}
														className={`relative cursor-pointer inline-flex h-6 w-11 items-center rounded-full transition-colors focus:outline-none ${config.autoOpen ? "bg-gradient-to-r from-[#490899] to-[#d32522]" : "bg-gray-medium/50"}`}
													>
														<span
															className={`inline-block h-4 w-4 transform rounded-full bg-white shadow transition-transform ${config.autoOpen ? "translate-x-6" : "translate-x-1"}`}
														/>
													</button>
												</div>
											</div>
										</div>
									</div>
								</div>
							</AccordionContent>
						</AccordionItem>

						{/* ---------------- Appearance ---------------- */}
						<AccordionItem
							value="appearance"
							className="border border-[#484848] text-gray-medium  hover:shadow-white/20"
						>
							<AccordionTrigger className="hover:no-underline">
								<div className="flex items-center gap-3">
									<Image src={IMAGE_URLS.APPEARANCE} alt="Appearance" width={20} height={20} />
									<span className="text-lg font-normal text-white">Appearance</span>
								</div>
							</AccordionTrigger>

							<AccordionContent className="px-0 pb-6">
								<div className="grid grid-cols-1 md:grid-cols-2 gap-4">
									{/* Primary Color */}
									<div className={getFieldCardClass("primaryColor")}>
										<Label variant="auth" className="text-white/90 font-normal text-sm">
											Primary Color
										</Label>
										<div className="flex gap-2 mt-1">
											<Input
												type="color"
												value={config.primaryColor}
												onFocus={() => activateField("primaryColor", "chat")}
												onChange={(e) => handleConfigChange("primaryColor", e.target.value, "primaryColor", "chat")}
												className="w-16 h-10 p-1 border border-[#484848]"
											/>
											<Input
												value={config.primaryColor}
												onFocus={() => activateField("primaryColor", "chat")}
												onChange={(e) => handleConfigChange("primaryColor", e.target.value, "primaryColor", "chat")}
												className="h-10 border border-[#484848]"
											/>
										</div>
									</div>

									{/* Header Text Color */}
									<div className={getFieldCardClass("bannerTextColor")}>
										<Label variant="auth" className="text-white/90 font-normal text-sm">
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
												className="w-16 h-10 p-1 border border-[#484848]"
											/>
											<Input
												value={config.bannerTextColor || "#ffffff"}
												onFocus={() => activateField("bannerTextColor", "chat")}
												onChange={(e) =>
													handleConfigChange("bannerTextColor", e.target.value, "bannerTextColor", "chat")
												}
												className="h-10 border border-[#484848]"
											/>
										</div>
									</div>

									{/* Intro Let's Chat Button Color */}
									<div className={getFieldCardClass("introPrimaryButtonBackgroundColor")}>
										<Label variant="auth" className="text-white/90 font-normal text-sm">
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
												className="w-16 h-10 p-1 border border-[#484848]"
											/>
											<Input
												value={config.introPrimaryButtonBackgroundColor || config.introPrimaryButtonColor || "#121212"}
												className="h-10 border border-[#484848]"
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

									{/* Intro Just Browsing Button Color */}
									<div className={getFieldCardClass("introSecondaryButtonBackgroundColor")}>
										<Label variant="auth" className="text-white/90 font-normal text-sm">
											Just Browsing Button Background Color
										</Label>
										<div className="flex gap-2 mt-1">
											<Input
												type="color"
												value={
													config.introSecondaryButtonBackgroundColor || config.introSecondaryButtonColor || "#f3f4f6"
												}
												onFocus={() => activateField("introSecondaryButtonBackgroundColor", "intro")}
												onChange={(e) =>
													handleConfigChange(
														"introSecondaryButtonBackgroundColor",
														e.target.value,
														"introSecondaryButtonBackgroundColor",
														"intro",
													)
												}
												className="w-16 h-10 p-1 border border-[#484848]"
											/>
											<Input
												value={
													config.introSecondaryButtonBackgroundColor || config.introSecondaryButtonColor || "#f3f4f6"
												}
												className="h-10 border border-[#484848]"
												onFocus={() => activateField("introSecondaryButtonBackgroundColor", "intro")}
												onChange={(e) =>
													handleConfigChange(
														"introSecondaryButtonBackgroundColor",
														e.target.value,
														"introSecondaryButtonBackgroundColor",
														"intro",
													)
												}
											/>
										</div>
									</div>

									{/* Bot Bubble Color */}
									<div className={getFieldCardClass("botColor")}>
										<Label variant="auth" className="text-white/90 font-normal text-sm">
											Bot Message Bubble Color
										</Label>
										<div className="flex gap-2 mt-1">
											<Input
												type="color"
												value={config.botColor || "#f1f5f9"}
												onFocus={() => activateField("botColor", "chat")}
												onChange={(e) => handleConfigChange("botColor", e.target.value, "botColor", "chat")}
												className="w-16 h-10 p-1 border border-[#484848]"
											/>
											<Input
												value={config.botColor || "#f1f5f9"}
												className="h-10 border border-[#484848]"
												onFocus={() => activateField("botColor", "chat")}
												onChange={(e) => handleConfigChange("botColor", e.target.value, "botColor", "chat")}
											/>
										</div>
									</div>
								</div>
							</AccordionContent>
						</AccordionItem>
					</Accordion>

					{/* Navigation Buttons */}

					<div className="absolute bottom-0 right-0 w-full border border-border-gray">
						{mode === "wizard" ? (
							<div className="w-full flex justify-between">
								<Button onClick={onBack} className="w-6/12  border-none" variant={"step_button"}>
									<ArrowLeft className="mr-2 h-5 w-5" />
									Back
								</Button>
								<Button
									onClick={handleSaveAndNext}
									disabled={isPending}
									className="w-6/12"
									variant={"next_step_button"}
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
