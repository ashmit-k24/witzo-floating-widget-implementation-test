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
import { useCallback, useEffect, useRef, useState } from "react";
import { toast } from "sonner";
import WidgetIconUploader from "./WidgetIconUploader";

interface Step2WidgetCustomizationProps {
	onBack?: () => void;
	onNext?: () => void;
	mode?: "wizard" | "standalone";
}

const normalizeFloatingType = (value?: string): "small" | "compact" => {
	return value === "compact" ? "compact" : "small";
};

interface WitzoChatElement extends HTMLElement {
	config?: {
		logoIcon?: string | null;
		bubbleIcon?: string | null;
		floatingType?: string;
	};
	updateFloatingType?: (type: string) => void;
}

const getNormalizedConfig = (source: WidgetConfig): WidgetConfig => {
	const normalizedConfig: WidgetConfig = {
		...source,
		floatingType: normalizeFloatingType(source.floatingType),
		showBranding: true,
		enableSoundNotifications: false,
	};
	delete normalizedConfig.bannerTextParagraph;
	delete normalizedConfig.bannerTextParagraphColor;
	return normalizedConfig;
};

const getDefaultPreviewIconUrl = (widgetEl: HTMLElement | null) => {
	const apiBaseUrl =
		widgetEl?.getAttribute("api-base-url") ||
		widgetEl?.getAttribute("api-url")?.replace(/\/api\/v1\/webhook$/, "") ||
		"";
	if (!apiBaseUrl) return "";
	return `${apiBaseUrl.replace(/\/+$/, "")}/assets/images/witzo.png`;
};

export default function DashboardCustomizationTab({ onBack, onNext, mode = "wizard" }: Step2WidgetCustomizationProps) {
	const { data: widget, isLoading: isLoadingWidget } = useWidget();
	const { mutate: createWidget, isPending: isCreating } = useCreateWidget();
	const { mutate: updateWidget, isPending: isUpdating } = useUpdateWidget();

	const [widgetName, setWidgetName] = useState("My Chatbot");

	const [config, setConfig] = useState<WidgetConfig>({
		primaryColor: "#121212",
		accentColor: "#471791",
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
		floatingBtnColor: "#471791",
		logoIcon: "",
		bubbleIcon: "",
		bannerTextColor: "#ffffff",
		closeButtonColor: "#ffffff",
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
	});

	const previewHostRef = useRef<HTMLDivElement>(null);
	const previewWidgetRef = useRef<WitzoChatElement | null>(null);
	const previewConfigRef = useRef<Record<string, unknown>>({});
	const autoCreateAttemptedRef = useRef(false);
	const [isPreparingWidget, setIsPreparingWidget] = useState(false);
	const [autoCreateFailed, setAutoCreateFailed] = useState(false);
	const [isPreviewBooting, setIsPreviewBooting] = useState(true);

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

	// Ensure widget exists before showing customization + preview
	useEffect(() => {
		if (isLoadingWidget || widget || autoCreateAttemptedRef.current || autoCreateFailed) return;
		autoCreateAttemptedRef.current = true;
		setIsPreparingWidget(true);

		const widgetData = {
			widgetName,
			widgetConfig: getNormalizedConfig(config),
			allowedDomains: [],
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

	const getPreviewConfig = useCallback(() => {
		const sharedIconUrl = config.logoIcon || config.bubbleIcon || "";
		return {
			apiUrl: widget?.apiBaseUrl || "",
			apiBaseUrl: widget?.apiBaseUrl || "",
			widgetKey: widget?.widgetKey || "",
			headerTitle: config.headerTitle || "Text Support",
			welcomeMessage: config.welcomeMessage || "**Hello! To assist you better**, may i have your full name ?",
			placeholderText: config.placeholderText || "Type your message...",
			bannerTextColor: config.bannerTextColor || "#ffffff",
			bannerColor: config.primaryColor || "#121212",
			sendColor: config.accentColor || "#471791",
			userChatColor: config.primaryColor || "#121212",
			closeButtonColor: config.closeButtonColor || "#ffffff",
			botColor: config.botColor || "#ff6699",
			floatingBtn: config.floatingBtnColor || config.primaryColor || "#471791",
			floatingType: normalizeFloatingType(config.floatingType),
			bubbleIcon: sharedIconUrl,
			logoIcon: sharedIconUrl,
			defaultLanguage: config.defaultLanguage || "en",
			autoOpen: false,
			introTitle: config.introTitle || "Witzo AI",
			introMessage: config.introMessage || "We're ready to help. Ask anything, from quick questions to complex topics.",
			introHelpOptionOneText: config.introHelpOptionOneText || "How Witzo works",
			introHelpOptionOneUrl: config.introHelpOptionOneUrl || "",
			introHelpOptionTwoText: config.introHelpOptionTwoText || "Explore AI features",
			introHelpOptionTwoUrl: config.introHelpOptionTwoUrl || "",
			introPrimaryButtonText: config.introPrimaryButtonText || "Let's Chat!",
			introSecondaryButtonText: config.introSecondaryButtonText || "Just browsing",
			introPrimaryButtonBackgroundColor:
				config.introPrimaryButtonBackgroundColor || config.introPrimaryButtonColor || "#121212",
			introSecondaryButtonBackgroundColor:
				config.introSecondaryButtonBackgroundColor || config.introSecondaryButtonColor || "#f3f4f6",
		};
	}, [config, widget]);

	const applyPreviewPatch = useCallback(
		(widgetEl: WitzoChatElement, patch: Record<string, unknown>, retryCount = 0) => {
			if (!widgetEl) return;

			const attrMap: Record<string, string> = {
				apiUrl: "api-url",
				apiBaseUrl: "api-base-url",
				widgetKey: "widget-key",
				headerTitle: "header-title",
				welcomeMessage: "welcome-message",
				placeholderText: "input-placeholder",
				bannerTextColor: "header-title-color",
				bannerColor: "header-background-color",
				sendColor: "send-button-color",
				userChatColor: "user-message-color",
				closeButtonColor: "close-button-color",
				botColor: "bot-color",
				floatingBtn: "launcher-color",
				floatingType: "launcher-type",
				bubbleIcon: "launcher-icon-url",
				logoIcon: "header-logo-url",
				defaultLanguage: "default-language",
				autoOpen: "auto-open",
				introTitle: "intro-title",
				introMessage: "intro-message",
				introHelpOptionOneText: "intro-help-option-one-text",
				introHelpOptionOneUrl: "intro-help-option-one-url",
				introHelpOptionTwoText: "intro-help-option-two-text",
				introHelpOptionTwoUrl: "intro-help-option-two-url",
				introPrimaryButtonText: "intro-primary-button-text",
				introSecondaryButtonText: "intro-secondary-button-text",
				introPrimaryButtonBackgroundColor: "intro-primary-button-background-color",
				introSecondaryButtonBackgroundColor: "intro-secondary-button-background-color",
			};

			Object.entries(patch).forEach(([key, value]) => {
				const attr = attrMap[key];
				if (!attr) return;
				if (value === undefined || value === null) {
					widgetEl.removeAttribute(attr);
					return;
				}
				widgetEl.setAttribute(attr, String(value));
			});

			const colorMap: Record<string, string> = {
				sendColor: "--color-primary",
				bannerColor: "--color-banner-bg",
				userChatColor: "--color-user-bubble",
				floatingBtn: "--color-floating-btn",
				botColor: "--color-bot-icon",
				closeButtonColor: "--color-close-btn",
				introPrimaryButtonBackgroundColor: "--color-intro-primary-btn",
				introSecondaryButtonBackgroundColor: "--color-intro-secondary-btn",
			};
			Object.entries(patch).forEach(([key, value]) => {
				const cssVar = colorMap[key];
				if (!cssVar || value == null) return;
				widgetEl.style.setProperty(cssVar, String(value));
			});

			const shadow = widgetEl.shadowRoot as ShadowRoot | null;
			if (!shadow) {
				if (retryCount < 10) {
					window.setTimeout(() => applyPreviewPatch(widgetEl, patch, retryCount + 1), 50);
				}
				return;
			}
			if (patch.headerTitle != null) {
				const title = shadow.getElementById("banner-text");
				if (title) title.textContent = String(patch.headerTitle);
			}
			if (patch.bannerTextColor != null) {
				const title = shadow.getElementById("banner-text") as HTMLElement | null;
				if (title) title.style.color = String(patch.bannerTextColor);
			}
			if (patch.placeholderText != null) {
				const input = shadow.getElementById("textMessageInput") as HTMLInputElement | null;
				if (input) input.placeholder = String(patch.placeholderText);
			}
			if (patch.introTitle != null) {
				const introTitle = shadow.getElementById("introTitle");
				if (introTitle) introTitle.textContent = String(patch.introTitle);
			}
			if (patch.introMessage != null) {
				const introMessage = shadow.getElementById("introMessage");
				if (introMessage) introMessage.textContent = String(patch.introMessage);
			}
			if (patch.introHelpOptionOneText != null) {
				const option = shadow.getElementById("introHelpOptionOneText");
				if (option) option.textContent = String(patch.introHelpOptionOneText);
			}
			if (patch.introHelpOptionOneUrl != null) {
				const item = shadow.getElementById("introHelpOptionOne") as HTMLElement | null;
				if (item) item.dataset.url = String(patch.introHelpOptionOneUrl || "");
			}
			if (patch.introHelpOptionTwoText != null) {
				const option = shadow.getElementById("introHelpOptionTwoText");
				if (option) option.textContent = String(patch.introHelpOptionTwoText);
			}
			if (patch.introHelpOptionTwoUrl != null) {
				const item = shadow.getElementById("introHelpOptionTwo") as HTMLElement | null;
				if (item) item.dataset.url = String(patch.introHelpOptionTwoUrl || "");
			}
			if (patch.introPrimaryButtonText != null) {
				const btn = shadow.getElementById("introStartBtn");
				if (btn) btn.textContent = String(patch.introPrimaryButtonText);
			}
			if (patch.introSecondaryButtonText != null) {
				const btn = shadow.getElementById("introBrowseBtn");
				if (btn) btn.textContent = String(patch.introSecondaryButtonText);
			}
			if (patch.logoIcon != null) {
				const logoUrl = String(patch.logoIcon || "").trim();
				const fallbackIconUrl = getDefaultPreviewIconUrl(widgetEl);
				const displayIconUrl = logoUrl || fallbackIconUrl;
				const headerIconWrap = shadow.querySelector(".chat-icon") as HTMLElement | null;
				const currentHeaderLogo = shadow.getElementById("logoIcon") as HTMLImageElement | null;
				if (headerIconWrap) {
					if (displayIconUrl) {
						const nextLogo = currentHeaderLogo || document.createElement("img");
						nextLogo.id = "logoIcon";
						nextLogo.alt = "Logo";
						nextLogo.src = displayIconUrl;
						if (!currentHeaderLogo) {
							headerIconWrap.replaceChildren(nextLogo);
						}
					}
				}

				const botIconWrappers = shadow.querySelectorAll(".bot-msg-chat-icon");
				botIconWrappers.forEach((wrap) => {
					const container = wrap as HTMLElement;
					const existingImg = container.querySelector("img") as HTMLImageElement | null;
					if (displayIconUrl) {
						const nextLogo = existingImg || document.createElement("img");
						nextLogo.alt = "Logo";
						nextLogo.src = displayIconUrl;
						if (!existingImg) {
							container.replaceChildren(nextLogo);
						}
					}
				});

				const introImage = shadow.querySelector(".intro-image") as HTMLImageElement | null;
				if (introImage) {
					introImage.src = displayIconUrl;
				}

				if (widgetEl.config) {
					widgetEl.config.logoIcon = logoUrl || null;
				}
			}
			if (patch.floatingType != null || patch.bubbleIcon != null) {
				if (patch.bubbleIcon != null && widgetEl.config) {
					widgetEl.config.bubbleIcon = (patch.bubbleIcon as string) || null;
				}
				if (typeof widgetEl.updateFloatingType === "function") {
					widgetEl.updateFloatingType((patch.floatingType as string) || widgetEl.config?.floatingType || "small");
				}
			}
		},
		[],
	);

	const mountPreviewWidget = useCallback(() => {
		if (!widget || !previewHostRef.current) return;
		const host = previewHostRef.current;
		host.innerHTML = "";
		const el = document.createElement("witzo-chat") as WitzoChatElement;
		el.setAttribute("preview-mode", "embedded");
		host.appendChild(el);
		previewWidgetRef.current = el;
		previewConfigRef.current = {};
		const basePreviewConfig = {
			apiUrl: widget.apiBaseUrl || "",
			apiBaseUrl: widget.apiBaseUrl || "",
			widgetKey: widget.widgetKey || "",
			autoOpen: false,
		};
		applyPreviewPatch(el, basePreviewConfig);
		previewConfigRef.current = basePreviewConfig;
		setIsPreviewBooting(false);
	}, [widget, applyPreviewPatch]);

	useEffect(() => {
		if (!widget?.widgetKey) return;
		setIsPreviewBooting(true);

		const initPreview = () => {
			mountPreviewWidget();
		};

		if (customElements.get("witzo-chat")) {
			initPreview();
			return;
		}

		const scriptSrc = widget.widgetScriptUrl || `${widget.apiBaseUrl || "http://localhost:3008"}/widget/witzo-chat.js`;
		let script = document.querySelector(`script[data-witzo-preview-src="${scriptSrc}"]`) as HTMLScriptElement | null;

		const onLoad = () => initPreview();
		const onError = () => {
			setIsPreviewBooting(false);
			toast.error("Failed to load widget preview script");
		};

		if (!script) {
			script = document.createElement("script");
			script.src = scriptSrc;
			script.async = true;
			script.dataset.witzoPreviewSrc = scriptSrc;
			document.head.appendChild(script);
		}

		script.addEventListener("load", onLoad);
		script.addEventListener("error", onError);

		return () => {
			script?.removeEventListener("load", onLoad);
			script?.removeEventListener("error", onError);
		};
	}, [widget?.widgetKey, widget?.widgetScriptUrl, widget?.apiBaseUrl, mountPreviewWidget]);

	useEffect(() => {
		const el = previewWidgetRef.current;
		if (!el || !widget) return;
		const nextConfig = getPreviewConfig();
		const previousConfig = previewConfigRef.current || {};
		const patch: Record<string, unknown> = {};
		Object.keys(nextConfig).forEach((key) => {
			if (nextConfig[key as keyof typeof nextConfig] !== previousConfig[key]) {
				patch[key] = nextConfig[key as keyof typeof nextConfig];
			}
		});
		if (Object.keys(patch).length === 0) return;
		applyPreviewPatch(el, patch);
		previewConfigRef.current = {
			...previousConfig,
			...patch,
		};
	}, [config, widget, getPreviewConfig, applyPreviewPatch]);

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

	const handleSave = () => {
		const normalizedConfig = getNormalizedConfig(config);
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
		const normalizedConfig = getNormalizedConfig(config);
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
										<Label variant="auth" className="text-black/70">
											Widget Icon
										</Label>
										<div className="mt-1">
											<WidgetIconUploader
												value={config.logoIcon || config.bubbleIcon || ""}
												onChange={handleSharedIconChange}
												disabled={isPending}
											/>
										</div>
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
											placeholder="Witzo AI"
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
										<Label htmlFor="introHelpOptionOneText" variant="auth" className="text-black/70">
											Quick Option 1 Text
										</Label>
										<Input
											id="introHelpOptionOneText"
											value={config.introHelpOptionOneText || ""}
											onChange={(e) => handleConfigChange("introHelpOptionOneText", e.target.value)}
											className="mt-1 border border-black/30 h-10"
											placeholder="How Witzo works"
										/>
									</div>

									<div>
										<Label htmlFor="introHelpOptionOneUrl" variant="auth" className="text-black/70">
											Quick Option 1 Link
										</Label>
										<Input
											id="introHelpOptionOneUrl"
											type="url"
											value={config.introHelpOptionOneUrl || ""}
											onChange={(e) => handleUrlConfigChange("introHelpOptionOneUrl", e.target.value)}
											className="mt-1 border border-black/30 h-10"
											placeholder="https://example.com/how-it-works"
										/>
									</div>

									<div>
										<Label htmlFor="introHelpOptionTwoText" variant="auth" className="text-black/70">
											Quick Option 2 Text
										</Label>
										<Input
											id="introHelpOptionTwoText"
											value={config.introHelpOptionTwoText || ""}
											onChange={(e) => handleConfigChange("introHelpOptionTwoText", e.target.value)}
											className="mt-1 border border-black/30 h-10"
											placeholder="Explore AI features"
										/>
									</div>

									<div>
										<Label htmlFor="introHelpOptionTwoUrl" variant="auth" className="text-black/70">
											Quick Option 2 Link
										</Label>
										<Input
											id="introHelpOptionTwoUrl"
											type="url"
											value={config.introHelpOptionTwoUrl || ""}
											onChange={(e) => handleUrlConfigChange("introHelpOptionTwoUrl", e.target.value)}
											className="mt-1 border border-black/30 h-10"
											placeholder="https://example.com/features"
										/>
									</div>

									<div>
										<Label htmlFor="introPrimaryButtonText" variant="auth" className="text-black/70">
											Let&apos;s Chat Button Text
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
												value={config.floatingBtnColor || config.primaryColor || "#471791"}
												onChange={(e) => handleConfigChange("floatingBtnColor", e.target.value)}
												className="w-16 h-10 p-1"
											/>
											<Input
												value={config.floatingBtnColor || config.primaryColor || "#471791"}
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
											Let&apos;s Chat Button Background Color
										</Label>
										<div className="flex gap-2 mt-1">
											<Input
												type="color"
												value={config.introPrimaryButtonBackgroundColor || config.introPrimaryButtonColor || "#121212"}
												onChange={(e) => handleConfigChange("introPrimaryButtonBackgroundColor", e.target.value)}
												className="w-16 h-10 p-1"
											/>
											<Input
												value={config.introPrimaryButtonBackgroundColor || config.introPrimaryButtonColor || "#121212"}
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
										{hasWidget ? "Save & Continue" : "Create & Continue"}
										<CheckCircle2 className="ml-2 h-5 w-5" />
									</>
								)}
							</Button>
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

				{/* Live Preview — embedded widget (no iframe feel) */}
				<div
					className="sticky top-6 self-start border border-[#E5E7EB] rounded-2xl mt-4 overflow-hidden relative bg-[#F6F7FB]"
					style={{ height: "640px" }}
				>
					<div ref={previewHostRef} className="w-full h-full relative" />
					{isPreviewBooting && (
						<div className="absolute inset-0 flex items-center justify-center bg-white/70 backdrop-blur-sm">
							<div className="flex items-center gap-2 text-gray-700">
								<Loader2 className="h-5 w-5 animate-spin text-blue-600" />
								<span>Loading live preview...</span>
							</div>
						</div>
					)}
				</div>
			</div>
		</div>
	);
}
