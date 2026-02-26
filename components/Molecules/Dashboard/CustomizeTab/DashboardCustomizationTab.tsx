"use client";

import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { IMAGE_URLS } from "@/constants/images.constants";
import { SUPPORTED_CHAT_LANGUAGES } from "@/constants/languages.constants";
import { useCreateWidget, useUpdateWidget, useWidget, type WidgetConfig } from "@/providers/widget";
import { ArrowLeft, CheckCircle2, Loader2 } from "lucide-react";
import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import { toast } from "sonner";

interface Step2WidgetCustomizationProps {
	onBack?: () => void;
	onNext?: () => void;
	mode?: "wizard" | "standalone";
}

const normalizeFloatingType = (value?: string): "small" | "compact" => {
	return value === "compact" ? "compact" : "small";
};

export default function DashboardCustomizationTab({ onBack, onNext, mode = "wizard" }: Step2WidgetCustomizationProps) {
	const { data: widget, isLoading: isLoadingWidget } = useWidget();
	const { mutate: createWidget, isPending: isCreating } = useCreateWidget();
	const { mutate: updateWidget, isPending: isUpdating } = useUpdateWidget();

	const [widgetName, setWidgetName] = useState("My Chatbot");

	const [config, setConfig] = useState<WidgetConfig>({
		primaryColor: "#120B14",
		accentColor: "#FC0E3F",
		textColor: "#1f2937",
		backgroundColor: "#ffffff",
		fontFamily: "system-ui, -apple-system, sans-serif",
		fontSize: "14px",
		borderRadius: "12px",
		welcomeMessage: "Hi! How can I help you today?",
		placeholderText: "Type your message...",
		headerTitle: "Text Chat",
		showBranding: true,
		enableSoundNotifications: true,
		theme: "light",
		defaultLanguage: "en",
		floatingType: "small",
		floatingBtnColor: "",
		logoIcon: "",
		bubbleIcon: "",
		bannerTextColor: "#ffffff",
		closeButtonColor: "#ffffff",
		botColor: "#f1f5f9",
		autoOpen: false,
		introTitle: "Good to see you!",
		introMessage: "We're ready to help. Ask anything, from quick questions to complex topics.",
		introPrimaryButtonText: "Let's Chat!",
		introSecondaryButtonText: "Just browsing",
		introPrimaryButtonColor: "#111827",
		introSecondaryButtonColor: "#f3f4f6",
		introPrimaryButtonBackgroundColor: "#111827",
		introSecondaryButtonBackgroundColor: "#f3f4f6",
	});

	const iframeRef = useRef<HTMLIFrameElement>(null);
	const debounceRef = useRef<ReturnType<typeof setTimeout> | null>(null);
	const [previewReady, setPreviewReady] = useState(false);

	const previewUrl = widget?.widgetScriptUrl
		? widget.widgetScriptUrl.replace("witzo-chat.js", "preview.html")
		: (process.env.NEXT_PUBLIC_WIDGET_PREVIEW_URL ?? "http://localhost:3008/widget/preview.html");

	// Load existing widget config
	useEffect(() => {
		if (widget) {
			const normalizedFloatingType = normalizeFloatingType(widget.widgetConfig?.floatingType);
			const loadedConfig = widget.widgetConfig || {};
			setWidgetName(widget.widgetName || "My Chatbot");
			setConfig((prev) => ({
				...prev,
				...loadedConfig,
				introPrimaryButtonBackgroundColor:
					loadedConfig.introPrimaryButtonBackgroundColor ||
					loadedConfig.introPrimaryButtonColor ||
					prev.introPrimaryButtonBackgroundColor,
				introSecondaryButtonBackgroundColor:
					loadedConfig.introSecondaryButtonBackgroundColor ||
					loadedConfig.introSecondaryButtonColor ||
					prev.introSecondaryButtonBackgroundColor,
				floatingType: normalizedFloatingType,
			}));
		}
	}, [widget]);

	// Listen for the iframe signalling it is ready
	useEffect(() => {
		function handleMessage(event: MessageEvent) {
			if (event.data?.type === "witzo-preview-ready") {
				setPreviewReady(true);
			}
		}
		window.addEventListener("message", handleMessage);
		return () => window.removeEventListener("message", handleMessage);
	}, []);

	// Send config to the iframe (debounced 250 ms) whenever config or readiness changes
	useEffect(() => {
		if (!previewReady) return;
		if (debounceRef.current) clearTimeout(debounceRef.current);
		debounceRef.current = setTimeout(() => {
			const iframe = iframeRef.current;
			if (!iframe?.contentWindow) return;
			const previewConfig = {
				widgetKey: widget?.widgetKey,
				apiUrl: widget?.apiBaseUrl,
				// Colors
				bannerColor: config.primaryColor,
				sendColor: config.accentColor,
				floatingBtn: config.floatingBtnColor || config.primaryColor,
				userChatColor: config.primaryColor,
				bannerTextColor: config.bannerTextColor,
				closeButtonColor: config.closeButtonColor,
				botColor: config.botColor,
				introPrimaryButtonColor: config.introPrimaryButtonColor,
				introSecondaryButtonColor: config.introSecondaryButtonColor,
				introPrimaryButtonBackgroundColor: config.introPrimaryButtonBackgroundColor || config.introPrimaryButtonColor,
				introSecondaryButtonBackgroundColor:
					config.introSecondaryButtonBackgroundColor || config.introSecondaryButtonColor,
				// Text / content
				bannerText: config.headerTitle,
				primaryText: config.welcomeMessage,
				logoIcon: config.logoIcon,
				placeholderText: config.placeholderText,
				introTitle: config.introTitle,
				introMessage: config.introMessage,
				introPrimaryButtonText: config.introPrimaryButtonText,
				introSecondaryButtonText: config.introSecondaryButtonText,
				bubbleIcon: config.bubbleIcon,
				// Behaviour
				floatingType: normalizeFloatingType(config.floatingType),
				autoOpen: config.autoOpen,
				defaultLanguage: config.defaultLanguage,
			};
			iframe.contentWindow.postMessage({ type: "witzo-config-update", config: previewConfig }, "*");
		}, 250);
		return () => {
			if (debounceRef.current) clearTimeout(debounceRef.current);
		};
	}, [config, previewReady, widget]);

	const handleConfigChange = (key: keyof WidgetConfig, value: unknown) => {
		setConfig((prev) => ({ ...prev, [key]: value }));
	};

	const handleSave = () => {
		const normalizedConfig: WidgetConfig = {
			...config,
			floatingType: normalizeFloatingType(config.floatingType),
			showBranding: true,
			enableSoundNotifications: false,
		};
		delete normalizedConfig.bannerTextParagraph;
		delete normalizedConfig.bannerTextParagraphColor;
		const widgetData = {
			widgetName,
			widgetConfig: normalizedConfig,
			allowedDomains: [], // Can be empty for now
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
		const normalizedConfig: WidgetConfig = {
			...config,
			floatingType: normalizeFloatingType(config.floatingType),
			showBranding: true,
			enableSoundNotifications: false,
		};
		delete normalizedConfig.bannerTextParagraph;
		delete normalizedConfig.bannerTextParagraphColor;
		const widgetData = {
			widgetName,
			widgetConfig: normalizedConfig,
			allowedDomains: [],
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

	return (
		<div className="w-full space-y-6 ">
			<div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
				{/* Configuration Panel */}
				<div className="space-y-6">
					<Accordion type="multiple" defaultValue={["basic", "appearance"]} className="space-y-4">
						{/* ---------------- Basic Settings ---------------- */}
						<AccordionItem value="basic" className="border border-[#E5E7EB] rounded-xl bg-white">
							<AccordionTrigger className="hover:no-underline !shadow-none">
								<div className="flex items-center gap-3">
									<Image src={IMAGE_URLS.BASIC_SETTINGS} alt="Basic Settings" width={20} height={20} />
									<span className="text-lg font-semibold text-gray-900">Basic Settings</span>
								</div>
							</AccordionTrigger>

							<AccordionContent className="px-6 pb-6">
								<div className="space-y-4">
									<div>
										<Label htmlFor="widgetName" variant="auth" className="text-black/70">
											Widget Name
										</Label>
										<Input
											id="widgetName"
											value={widgetName}
											onChange={(e) => setWidgetName(e.target.value)}
											className="mt-1 border border-black/30 h-10"
										/>
									</div>

									<div>
										<Label htmlFor="headerTitle" variant="auth" className="text-black/70">
											Header Title
										</Label>
										<Input
											id="headerTitle"
											value={config.headerTitle}
											onChange={(e) => handleConfigChange("headerTitle", e.target.value)}
											className="mt-1"
										/>
									</div>

									<div>
										<Label htmlFor="welcomeMessage" variant="auth" className="text-black/70">
											First Chat Message
										</Label>
										<Input
											id="welcomeMessage"
											value={config.welcomeMessage}
											onChange={(e) => handleConfigChange("welcomeMessage", e.target.value)}
											className="mt-1"
										/>
									</div>

									<div>
										<Label htmlFor="placeholderText" variant="auth" className="text-black/70">
											Placeholder Text
										</Label>
										<Input
											id="placeholderText"
											value={config.placeholderText}
											onChange={(e) => handleConfigChange("placeholderText", e.target.value)}
											className="mt-1"
										/>
									</div>

									<div>
										<Label htmlFor="defaultLanguage" variant="auth" className="text-black/70">
											Default Language
										</Label>
										<select
											id="defaultLanguage"
											value={config.defaultLanguage || "en"}
											onChange={(e) => handleConfigChange("defaultLanguage", e.target.value)}
											className="mt-1 border border-black/30 h-10 w-full rounded-md px-3 bg-white text-sm focus:outline-none"
										>
											{SUPPORTED_CHAT_LANGUAGES.map((language) => (
												<option key={language.code} value={language.code}>
													{language.label}
												</option>
											))}
										</select>
									</div>

									<div>
										<Label htmlFor="floatingType" variant="auth" className="text-black/70">
											Floating Button Style
										</Label>
										<select
											id="floatingType"
											value={normalizeFloatingType(config.floatingType)}
											onChange={(e) => handleConfigChange("floatingType", e.target.value)}
											className="mt-1 border border-black/30 h-10 w-full rounded-md px-3 bg-white text-sm focus:outline-none"
										>
											<option value="small">Small (icon only)</option>
											<option value="compact">Compact (icon + label)</option>
										</select>
									</div>

									<div>
										<Label htmlFor="bubbleIcon" variant="auth" className="text-black/70">
											Floating Button Icon URL
										</Label>
										<Input
											id="bubbleIcon"
											value={config.bubbleIcon || ""}
											onChange={(e) => {
												const value = e.target.value;
												if (/^(data:|blob:|javascript:)/i.test(value.trim())) {
													toast.warning("Only direct image links are allowed.");
													return;
												}
												handleConfigChange("bubbleIcon", value);
											}}
											className="mt-1 border border-black/30 h-10"
											placeholder="https://example.com/floating-icon.png"
										/>
									</div>

									<div>
										<Label htmlFor="logoIcon" variant="auth" className="text-black/70">
											Header Icon URL
										</Label>
										<Input
											id="logoIcon"
											value={config.logoIcon || ""}
											onChange={(e) => {
												const value = e.target.value;
												if (/^(data:|blob:|javascript:)/i.test(value.trim())) {
													toast.warning(
														"Only direct image links are allowed. Use a URL starting with http:// or https://",
													);
													return;
												}
												handleConfigChange("logoIcon", value);
											}}
											className="mt-1 border border-black/30 h-10"
											placeholder="https://example.com/header-icon.png"
										/>
									</div>

									<div>
										<Label htmlFor="introTitle" variant="auth" className="text-black/70">
											Intro Title
										</Label>
										<Input
											id="introTitle"
											value={config.introTitle || ""}
											onChange={(e) => handleConfigChange("introTitle", e.target.value)}
											className="mt-1 border border-black/30 h-10"
											placeholder="Good to see you!"
										/>
									</div>

									<div>
										<Label htmlFor="introMessage" variant="auth" className="text-black/70">
											Intro Message
										</Label>
										<Input
											id="introMessage"
											value={config.introMessage || ""}
											onChange={(e) => handleConfigChange("introMessage", e.target.value)}
											className="mt-1 border border-black/30 h-10"
											placeholder="We're ready to help. Ask anything..."
										/>
									</div>

									<div>
										<Label htmlFor="introPrimaryButtonText" variant="auth" className="text-black/70">
											Let's Chat Button Text
										</Label>
										<Input
											id="introPrimaryButtonText"
											value={config.introPrimaryButtonText || ""}
											onChange={(e) => handleConfigChange("introPrimaryButtonText", e.target.value)}
											className="mt-1 border border-black/30 h-10"
											placeholder="Let's Chat!"
										/>
									</div>

									<div>
										<Label htmlFor="introSecondaryButtonText" variant="auth" className="text-black/70">
											Just Browsing Button Text
										</Label>
										<Input
											id="introSecondaryButtonText"
											value={config.introSecondaryButtonText || ""}
											onChange={(e) => handleConfigChange("introSecondaryButtonText", e.target.value)}
											className="mt-1 border border-black/30 h-10"
											placeholder="Just browsing"
										/>
									</div>

									<div className="flex items-center justify-between pt-1">
										<Label htmlFor="autoOpen" variant="auth" className="text-black/70">
											Auto-open widget on load
										</Label>
										<button
											id="autoOpen"
											role="switch"
											aria-checked={config.autoOpen ? "true" : "false"}
											onClick={() => handleConfigChange("autoOpen", !config.autoOpen)}
											className={`relative inline-flex h-6 w-11 items-center rounded-full transition-colors focus:outline-none ${config.autoOpen ? "bg-blue-600" : "bg-gray-300"}`}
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
						<AccordionItem value="appearance" className="border border-[#E5E7EB] rounded-xl bg-white">
							<AccordionTrigger className="hover:no-underline">
								<div className="flex items-center gap-3">
									<Image src={IMAGE_URLS.APPEARANCE} alt="Appearance" width={20} height={20} />
									<span className="text-lg font-semibold text-gray-900">Appearance</span>
								</div>
							</AccordionTrigger>

							<AccordionContent className="px-6 pb-6">
								<div className="space-y-4">
									{/* Primary Color */}
									<div>
										<Label variant="auth" className="text-black/70">
											Primary Color
										</Label>
										<div className="flex gap-2 mt-1">
											<Input
												type="color"
												value={config.primaryColor}
												onChange={(e) => handleConfigChange("primaryColor", e.target.value)}
												className="w-16 h-10 p-1"
											/>
											<Input
												value={config.primaryColor}
												onChange={(e) => handleConfigChange("primaryColor", e.target.value)}
											/>
										</div>
									</div>

									{/* Accent Color */}
									<div>
										<Label variant="auth" className="text-black/70">
											Accent Color
										</Label>
										<div className="flex gap-2 mt-1">
											<Input
												type="color"
												value={config.accentColor}
												onChange={(e) => handleConfigChange("accentColor", e.target.value)}
												className="w-16 h-10 p-1"
											/>
											<Input
												value={config.accentColor}
												onChange={(e) => handleConfigChange("accentColor", e.target.value)}
											/>
										</div>
									</div>

									{/* Floating Button Color */}
									<div>
										<Label variant="auth" className="text-black/70">
											Floating Button Color
										</Label>
										<div className="flex gap-2 mt-1">
											<Input
												type="color"
												value={config.floatingBtnColor || config.primaryColor || "#120B14"}
												onChange={(e) => handleConfigChange("floatingBtnColor", e.target.value)}
												className="w-16 h-10 p-1"
											/>
											<Input
												value={config.floatingBtnColor || config.primaryColor || "#120B14"}
												onChange={(e) => handleConfigChange("floatingBtnColor", e.target.value)}
											/>
										</div>
									</div>

									{/* Header Text Color */}
									<div>
										<Label variant="auth" className="text-black/70">
											Header Text Color
										</Label>
										<div className="flex gap-2 mt-1">
											<Input
												type="color"
												value={config.bannerTextColor || "#ffffff"}
												onChange={(e) => handleConfigChange("bannerTextColor", e.target.value)}
												className="w-16 h-10 p-1"
											/>
											<Input
												value={config.bannerTextColor || "#ffffff"}
												onChange={(e) => handleConfigChange("bannerTextColor", e.target.value)}
											/>
										</div>
									</div>

									{/* Intro Let's Chat Button Color */}
									<div>
										<Label variant="auth" className="text-black/70">
											Let's Chat Button Background Color
										</Label>
										<div className="flex gap-2 mt-1">
											<Input
												type="color"
												value={config.introPrimaryButtonBackgroundColor || config.introPrimaryButtonColor || "#111827"}
												onChange={(e) => handleConfigChange("introPrimaryButtonBackgroundColor", e.target.value)}
												className="w-16 h-10 p-1"
											/>
											<Input
												value={config.introPrimaryButtonBackgroundColor || config.introPrimaryButtonColor || "#111827"}
												onChange={(e) => handleConfigChange("introPrimaryButtonBackgroundColor", e.target.value)}
											/>
										</div>
									</div>

									{/* Intro Just Browsing Button Color */}
									<div>
										<Label variant="auth" className="text-black/70">
											Just Browsing Button Background Color
										</Label>
										<div className="flex gap-2 mt-1">
											<Input
												type="color"
												value={
													config.introSecondaryButtonBackgroundColor || config.introSecondaryButtonColor || "#f3f4f6"
												}
												onChange={(e) => handleConfigChange("introSecondaryButtonBackgroundColor", e.target.value)}
												className="w-16 h-10 p-1"
											/>
											<Input
												value={
													config.introSecondaryButtonBackgroundColor || config.introSecondaryButtonColor || "#f3f4f6"
												}
												onChange={(e) => handleConfigChange("introSecondaryButtonBackgroundColor", e.target.value)}
											/>
										</div>
									</div>

									{/* Close Button Color */}
									<div>
										<Label variant="auth" className="text-black/70">
											Close Button Color
										</Label>
										<div className="flex gap-2 mt-1">
											<Input
												type="color"
												value={config.closeButtonColor || "#ffffff"}
												onChange={(e) => handleConfigChange("closeButtonColor", e.target.value)}
												className="w-16 h-10 p-1"
											/>
											<Input
												value={config.closeButtonColor || "#ffffff"}
												onChange={(e) => handleConfigChange("closeButtonColor", e.target.value)}
											/>
										</div>
									</div>

									{/* Bot Bubble Color */}
									<div>
										<Label variant="auth" className="text-black/70">
											Bot Message Bubble Color
										</Label>
										<div className="flex gap-2 mt-1">
											<Input
												type="color"
												value={config.botColor || "#f1f5f9"}
												onChange={(e) => handleConfigChange("botColor", e.target.value)}
												className="w-16 h-10 p-1"
											/>
											<Input
												value={config.botColor || "#f1f5f9"}
												onChange={(e) => handleConfigChange("botColor", e.target.value)}
											/>
										</div>
									</div>
								</div>
							</AccordionContent>
						</AccordionItem>
					</Accordion>

					{/* Navigation Buttons */}
					{mode === "wizard" ? (
						<div className="flex justify-between sticky bottom-0 py-4 mt-4 border-t ">
							<Button
								onClick={onBack}
								size="lg"
								className="px-8 bg-white border border-gray-300 text-gray-800 hover:bg-gray-100"
							>
								<ArrowLeft className="mr-2 h-5 w-5" />
								Back
							</Button>
							{hasWidget && (
								<Button
									onClick={handleSaveAndNext}
									disabled={isPending}
									size="lg"
									className="bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-700 hover:to-purple-700 text-white px-8"
								>
									{isPending ? (
										<>
											<Loader2 className="mr-2 h-5 w-5 animate-spin" />
											Saving...
										</>
									) : (
										<>
											Next: Get Widget Code
											<CheckCircle2 className="ml-2 h-5 w-5" />
										</>
									)}
								</Button>
							)}
						</div>
					) : (
						<div className="flex justify-end pt-4 border-t">
							<Button onClick={handleSave} disabled={isPending} className="min-w-[200px] ">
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

				{/* Live Preview — real widget in iframe */}
				<div
					className="sticky top-6 self-start border border-[#E5E7EB] rounded-2xl mt-4 overflow-hidden"
					style={{ height: "640px" }}
				>
					<iframe
						ref={iframeRef}
						src={previewUrl}
						className="w-full h-full border-0"
						title="Widget Live Preview"
						allow="same-origin"
					/>
				</div>
			</div>
		</div>
	);
}
