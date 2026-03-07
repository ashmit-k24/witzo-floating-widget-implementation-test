"use client";

import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import DashboardImage2 from "@/components/Molecules/DashBoardImageSection/DashboardImage2";
import { IMAGE_URLS } from "@/constants/images.constants";
import { SUPPORTED_CHAT_LANGUAGES } from "@/constants/languages.constants";
import { useCreateWidget, useUpdateWidget, useWidget, type WidgetConfig } from "@/providers/widget";
import { ArrowLeft, CheckCircle2, Loader2 } from "lucide-react";
import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import { toast } from "sonner";
import WidgetIconUploader from "./WidgetIconUploader";
import { Select } from "@/components/ui/select";

interface Step2WidgetCustomizationProps {
	onBack?: () => void;
	onNext?: () => void;
	mode?: "wizard" | "standalone";
}

const normalizeFloatingType = (value?: string): "small" | "compact" => {
	return value === "compact" ? "compact" : "small";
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
	const { mutate: createWidget, isPending: isCreating } = useCreateWidget();
	const { mutate: updateWidget, isPending: isUpdating } = useUpdateWidget();

	const [widgetName, setWidgetName] = useState("My Chatbot");

	const [config, setConfig] = useState<WidgetConfig>(DEFAULT_DASHBOARD_WIDGET_CONFIG);

	const autoCreateAttemptedRef = useRef(false);
	const [isPreparingWidget, setIsPreparingWidget] = useState(false);
	const [autoCreateFailed, setAutoCreateFailed] = useState(false);

	// Load existing widget config
	useEffect(() => {
		if (widget) {
			setWidgetName(widget.widgetName || "My Chatbot");
			setConfig((prev) => hydrateDashboardConfig(widget.widgetConfig || {}, prev));
		}
	}, [widget]);

	// Ensure widget exists before showing customization + preview
	useEffect(() => {
		if (isLoadingWidget || widget || autoCreateAttemptedRef.current || autoCreateFailed) return;
		autoCreateAttemptedRef.current = true;
		setIsPreparingWidget(true);

		const widgetData = {
			widgetName,
			widgetConfig: getNormalizedConfig(config),
		};

		createWidget(widgetData, {
			onSuccess: () => {
				setIsPreparingWidget(false);
				setAutoCreateFailed(false);
				toast.success("Widget created. You can now customize and preview it.");
			},
			onError: (error) => {
				setIsPreparingWidget(false);
				setAutoCreateFailed(true);
				toast.error(error.message || "Failed to prepare widget customization");
			},
		});
	}, [isLoadingWidget, widget, createWidget, autoCreateFailed, config, widgetName]);

	const handleConfigChange = (key: keyof WidgetConfig, value: unknown) => {
		setConfig((prev) => ({ ...prev, [key]: value }));
	};

	const handleSharedIconChange = (url: string) => {
		setConfig((prev) => ({
			...prev,
			logoIcon: url,
			bubbleIcon: url,
		}));
	};

	const handleUrlConfigChange = (key: keyof WidgetConfig, value: string) => {
		if (/^(data:|blob:|javascript:)/i.test(value.trim())) {
			toast.warning("Only http:// or https:// links are allowed.");
			return;
		}
		handleConfigChange(key, value);
	};

	useEffect(() => {
		window.dispatchEvent(new CustomEvent<WidgetConfig>(PREVIEW_EVENT, { detail: config }));
	}, [config]);

	const handleSave = () => {
		const normalizedConfig = getNormalizedConfig(config);
		const widgetData = {
			widgetName,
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
		const normalizedConfig = getNormalizedConfig(config);
		const widgetData = {
			widgetName,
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

	const isPending = isCreating || isUpdating;
	const hasWidget = Boolean(widget);

	if (isLoadingWidget) {
		return (
			<div className="flex items-center justify-center min-h-[400px]">
				<Loader2 className="h-8 w-8 animate-spin text-blue-600" />
				<span className="ml-3 text-gray-600">Loading widget configuration...</span>
			</div>
		);
	}

	if (!widget && (isPreparingWidget || isCreating)) {
		return (
			<div className="flex items-center justify-center min-h-[400px]">
				<Loader2 className="h-8 w-8 animate-spin text-blue-600" />
				<span className="ml-3 text-gray-600">Preparing widget customization...</span>
			</div>
		);
	}

	if (!widget && autoCreateFailed) {
		return (
			<div className="flex flex-col items-center justify-center min-h-[400px] gap-4">
				<p className="text-gray-700">Unable to auto-create widget for customization.</p>
				<Button
					onClick={() => {
						autoCreateAttemptedRef.current = false;
						setAutoCreateFailed(false);
					}}
					className="min-w-[180px]"
				>
					Retry Create Widget
				</Button>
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
						<AccordionItem value="basic" className="border border-gray-medium text-gray-medium hover:shadow-white/20">
							<AccordionTrigger className="hover:no-underline !shadow-none ">
								<div className="flex items-center gap-3">
									<Image src={IMAGE_URLS.BASIC_SETTINGS} alt="Basic Settings" width={20} height={20} />
									<span className="text-lg font-normal text-white">Basic Settings</span>
								</div>
							</AccordionTrigger>

							<AccordionContent className="px-0 pb-6 ">
								<div className="space-y-4">
									<div>
										<Label htmlFor="widgetName" variant="auth" className="text-white/90 font-normal">
											Widget Name
										</Label>
										<Input
											id="widgetName"
											value={widgetName}
											onChange={(e) => setWidgetName(e.target.value)}
											className="mt-1 border border-gray-medium h-10"
										/>
									</div>

									<div>
										<Label htmlFor="headerTitle" variant="auth" className="text-white/90 font-normal">
											Header Title
										</Label>
										<Input
											id="headerTitle"
											value={config.headerTitle}
											onChange={(e) => handleConfigChange("headerTitle", e.target.value)}
											className="mt-1  border border-gray-medium"
										/>
									</div>

									<div>
										<Label htmlFor="welcomeMessage" variant="auth" className="text-white/90 font-normal">
											First Chat Message
										</Label>
										<Input
											id="welcomeMessage"
											value={config.welcomeMessage}
											onChange={(e) => handleConfigChange("welcomeMessage", e.target.value)}
											className="mt-1 border border-gray-medium"
										/>
									</div>

									<div>
										<Label htmlFor="placeholderText" variant="auth" className="text-white/90 font-normal">
											Placeholder Text
										</Label>
										<Input
											id="placeholderText"
											value={config.placeholderText}
											onChange={(e) => handleConfigChange("placeholderText", e.target.value)}
											className="mt-1 border border-gray-medium"
										/>
									</div>

									<div>
										<Label htmlFor="defaultLanguage" variant="auth" className="text-white/90 font-normal">
											Default Language
										</Label>
										<select
											id="defaultLanguage"
											value={config.defaultLanguage || "en"}
											onChange={(e) => handleConfigChange("defaultLanguage", e.target.value)}
											className="mt-1 border border-gray-medium h-10 w-full rounded-md px-3 text-sm focus:outline-none"
										>
											{SUPPORTED_CHAT_LANGUAGES.map((language) => (
												<option key={language.code} value={language.code}>
													{language.label}
												</option>
											))}
										</select>
									</div>

									<div>
										<Label htmlFor="floatingType" variant="auth" className="text-white/90 font-normal">
											Floating Button Style
										</Label>
										<select
											id="floatingType"
											value={normalizeFloatingType(config.floatingType)}
											onChange={(e) => handleConfigChange("floatingType", e.target.value)}
											className="mt-1 border border-gray-medium h-10 w-full rounded-md px-3 text-sm focus:outline-none"
										>
											<option value="small">Small (icon only)</option>
											<option value="compact">Compact (icon + label)</option>
										</select>
									</div>

									<div>
										<Label variant="auth" className="text-white/90 font-normal">
											Widget Icon
										</Label>
										<div className="mt-1 border rounded-lg border-gray-medium">
											<WidgetIconUploader
												value={config.logoIcon || config.bubbleIcon || ""}
												onChange={handleSharedIconChange}
												disabled={isPending}
											/>
										</div>
									</div>

									<div>
										<Label htmlFor="introTitle" variant="auth" className="text-white/90 font-normal">
											Intro Title
										</Label>
										<Input
											id="introTitle"
											value={config.introTitle || ""}
											onChange={(e) => handleConfigChange("introTitle", e.target.value)}
											className="mt-1 border border-gray-medium h-10"
											placeholder="Witzo AI"
										/>
									</div>

									<div>
										<Label htmlFor="introMessage" variant="auth" className="text-white/90 font-normal">
											Intro Message
										</Label>
										<Input
											id="introMessage"
											value={config.introMessage || ""}
											onChange={(e) => handleConfigChange("introMessage", e.target.value)}
											className="mt-1 border border-gray-medium h-10"
											placeholder="We're ready to help. Ask anything..."
										/>
									</div>

									<div>
										<Label htmlFor="introHelpOptionOneText" variant="auth" className="text-white/90 font-normal">
											Quick Option 1 Text
										</Label>
										<Input
											id="introHelpOptionOneText"
											value={config.introHelpOptionOneText || ""}
											onChange={(e) => handleConfigChange("introHelpOptionOneText", e.target.value)}
											className="mt-1 border border-gray-medium h-10"
											placeholder="How Witzo works"
										/>
									</div>

									<div>
										<Label htmlFor="introHelpOptionOneUrl" variant="auth" className="text-white/90 font-normal">
											Quick Option 1 Link
										</Label>
										<Input
											id="introHelpOptionOneUrl"
											type="url"
											value={config.introHelpOptionOneUrl || ""}
											onChange={(e) => handleUrlConfigChange("introHelpOptionOneUrl", e.target.value)}
											className="mt-1 border border-gray-medium h-10"
											placeholder="https://example.com/how-it-works"
										/>
									</div>

									<div>
										<Label htmlFor="introHelpOptionTwoText" variant="auth" className="text-white/90 font-normal">
											Quick Option 2 Text
										</Label>
										<Input
											id="introHelpOptionTwoText"
											value={config.introHelpOptionTwoText || ""}
											onChange={(e) => handleConfigChange("introHelpOptionTwoText", e.target.value)}
											className="mt-1 border border-gray-medium h-10"
											placeholder="Explore AI features"
										/>
									</div>

									<div>
										<Label htmlFor="introHelpOptionTwoUrl" variant="auth" className="text-white/90 font-normal">
											Quick Option 2 Link
										</Label>
										<Input
											id="introHelpOptionTwoUrl"
											type="url"
											value={config.introHelpOptionTwoUrl || ""}
											onChange={(e) => handleUrlConfigChange("introHelpOptionTwoUrl", e.target.value)}
											className="mt-1 border border-gray-medium h-10"
											placeholder="https://example.com/features"
										/>
									</div>

									<div>
										<Label htmlFor="introPrimaryButtonText" variant="auth" className="text-white/90 font-normal">
											Let&apos;s Chat Button Text
										</Label>
										<Input
											id="introPrimaryButtonText"
											value={config.introPrimaryButtonText || ""}
											onChange={(e) => handleConfigChange("introPrimaryButtonText", e.target.value)}
											className="mt-1 border border-gray-medium h-10"
											placeholder="Let's Chat!"
										/>
									</div>

									<div>
										<Label htmlFor="introSecondaryButtonText" variant="auth" className="text-white/90 font-normal">
											Just Browsing Button Text
										</Label>
										<Input
											id="introSecondaryButtonText"
											value={config.introSecondaryButtonText || ""}
											onChange={(e) => handleConfigChange("introSecondaryButtonText", e.target.value)}
											className="mt-1 border border-gray-medium h-10"
											placeholder="Just browsing"
										/>
									</div>

									<div className="flex items-center justify-between pt-1">
										<Label htmlFor="autoOpen" variant="auth" className="text-white/90 font-normal">
											Auto-open widget on load
										</Label>
										<button
											id="autoOpen"
											role="switch"
											aria-checked={config.autoOpen ? "true" : "false"}
											onClick={() => handleConfigChange("autoOpen", !config.autoOpen)}
											className={`relative cursor-pointer inline-flex h-6 w-11 items-center rounded-full transition-colors focus:outline-none ${config.autoOpen ? "bg-gradient-to-r from-[#490899] to-[#d32522]" : "bg-gray-medium/50"}`}
										>
											<span
												className={`inline-block h-4 w-4 transform rounded-full bg-white shadow transition-transform ${config.autoOpen ? "translate-x-6" : "translate-x-1"}`}
											/>
										</button>
									</div>
								</div>
							</AccordionContent>
						</AccordionItem>

						{/* ---------------- Appearance ---------------- */}
						<AccordionItem
							value="appearance"
							className="border border-gray-medium text-gray-medium  hover:shadow-white/20"
						>
							<AccordionTrigger className="hover:no-underline">
								<div className="flex items-center gap-3">
									<Image src={IMAGE_URLS.APPEARANCE} alt="Appearance" width={20} height={20} />
									<span className="text-lg font-normal text-white">Appearance</span>
								</div>
							</AccordionTrigger>

							<AccordionContent className="px-0 pb-6">
								<div className="grid grid-cols-2 gap-4">
									{/* Primary Color */}
									<div>
										<Label variant="auth" className="text-white/90 font-normal text-sm">
											Primary Color
										</Label>
										<div className="flex gap-2 mt-1">
											<Input
												type="color"
												value={config.primaryColor}
												onChange={(e) => handleConfigChange("primaryColor", e.target.value)}
												className="w-16 h-10 p-1 border border-gray-medium"
											/>
											<Input
												value={config.primaryColor}
												onChange={(e) => handleConfigChange("primaryColor", e.target.value)}
												className="h-10 border border-gray-medium"
											/>
										</div>
									</div>

									{/* Header Text Color */}
									<div>
										<Label variant="auth" className="text-white/90 font-normal text-sm">
											Header Text Color
										</Label>
										<div className="flex gap-2 mt-1">
											<Input
												type="color"
												value={config.bannerTextColor || "#ffffff"}
												onChange={(e) => handleConfigChange("bannerTextColor", e.target.value)}
												className="w-16 h-10 p-1 border border-gray-medium"
											/>
											<Input
												value={config.bannerTextColor || "#ffffff"}
												onChange={(e) => handleConfigChange("bannerTextColor", e.target.value)}
												className="h-10 border border-gray-medium"
											/>
										</div>
									</div>

									{/* Intro Let's Chat Button Color */}
									<div>
										<Label variant="auth" className="text-white/90 font-normal text-sm">
											Let&apos;s Chat Button Background Color
										</Label>
										<div className="flex gap-2 mt-1">
											<Input
												type="color"
												value={config.introPrimaryButtonBackgroundColor || config.introPrimaryButtonColor || "#121212"}
												onChange={(e) => handleConfigChange("introPrimaryButtonBackgroundColor", e.target.value)}
												className="w-16 h-10 p-1 border border-gray-medium"
											/>
											<Input
												value={config.introPrimaryButtonBackgroundColor || config.introPrimaryButtonColor || "#121212"}
												className="h-10 border border-gray-medium"
												onChange={(e) => handleConfigChange("introPrimaryButtonBackgroundColor", e.target.value)}
											/>
										</div>
									</div>

									{/* Intro Just Browsing Button Color */}
									<div>
										<Label variant="auth" className="text-white/90 font-normal text-sm">
											Just Browsing Button Background Color
										</Label>
										<div className="flex gap-2 mt-1">
											<Input
												type="color"
												value={
													config.introSecondaryButtonBackgroundColor || config.introSecondaryButtonColor || "#f3f4f6"
												}
												onChange={(e) => handleConfigChange("introSecondaryButtonBackgroundColor", e.target.value)}
												className="w-16 h-10 p-1 border border-gray-medium"
											/>
											<Input
												value={
													config.introSecondaryButtonBackgroundColor || config.introSecondaryButtonColor || "#f3f4f6"
												}
												className="h-10 border border-gray-medium"
												onChange={(e) => handleConfigChange("introSecondaryButtonBackgroundColor", e.target.value)}
											/>
										</div>
									</div>

									{/* Bot Bubble Color */}
									<div>
										<Label variant="auth" className="text-white/90 font-normal text-sm">
											Bot Message Bubble Color
										</Label>
										<div className="flex gap-2 mt-1">
											<Input
												type="color"
												value={config.botColor || "#f1f5f9"}
												onChange={(e) => handleConfigChange("botColor", e.target.value)}
												className="w-16 h-10 p-1 border border-gray-medium"
											/>
											<Input
												value={config.botColor || "#f1f5f9"}
												className="h-10 border border-gray-medium"
												onChange={(e) => handleConfigChange("botColor", e.target.value)}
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
