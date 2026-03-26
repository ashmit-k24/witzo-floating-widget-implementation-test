"use client";

import { IMAGE_URLS } from "@/constants/images.constants";
import { useWidget, type WidgetConfig } from "@/providers/widget";
import { Loader2 } from "lucide-react";
import Image from "next/image";
import { useCallback, useEffect, useRef, useState } from "react";
import { toast } from "sonner";

type PreviewScreen = "intro" | "chat";

interface PreviewEventDetail {
	config: WidgetConfig;
	activeField?: string | null;
	previewScreen?: PreviewScreen;
}

interface WitzoChatElement extends HTMLElement {
	config?: {
		showIntroScreen: boolean;
		logoIcon?: string | null;
		bubbleIcon?: string | null;
		floatingType?: string;
		primaryText?: string | null;
		defaultLanguage?: string | null;
	};
	selectedLanguage?: string;
	isOpen?: boolean;
	hasStartedChat?: boolean;
	toggleChat?: () => void;
	handleLanguageSelect?: (code?: string) => void;
	updateFloatingType?: (type: string) => void;
	showIntroScreen?: (visible: boolean, animate?: boolean) => void;
	startChatFromIntro?: () => void;
	displayDefaultMessage?: () => void;
	parseMarkdown?: (text: string) => string;
}

const normalizeFloatingType = (value?: string): "small" | "compact" => {
	return value === "compact" ? "compact" : "small";
};

const getDefaultPreviewIconUrl = () => "/api/widget/preview-icon";

const PREVIEW_EVENT = "witzo:dashboard-preview-config";

export default function DashboardImage2() {
	const { data: widget } = useWidget();
	const previewHostRef = useRef<HTMLDivElement>(null);
	const previewWidgetRef = useRef<WitzoChatElement | null>(null);
	const previewConfigRef = useRef<Record<string, unknown>>({});
	const lastPreviewScreenRef = useRef<PreviewScreen>("chat");
	const [isPreviewBooting, setIsPreviewBooting] = useState(true);
	const [liveConfig, setLiveConfig] = useState<WidgetConfig>({});
	const [activeField, setActiveField] = useState<string | null>(null);
	const [previewScreen, setPreviewScreen] = useState<PreviewScreen>("chat");

	useEffect(() => {
		if (!widget?.widgetConfig) return;
		setLiveConfig((prev) => ({ ...widget.widgetConfig, ...prev }));
	}, [widget?.widgetConfig]);

	useEffect(() => {
		const onPreviewConfig = (event: Event) => {
			const customEvent = event as CustomEvent<WidgetConfig | PreviewEventDetail>;
			const detail = customEvent.detail;
			if (!detail) return;

			if ("config" in detail) {
				setLiveConfig(detail.config);
				setActiveField(detail.activeField ?? null);
				setPreviewScreen(detail.previewScreen ?? "chat");
				return;
			}

			setLiveConfig(detail);
		};
		window.addEventListener(PREVIEW_EVENT, onPreviewConfig as EventListener);
		return () => {
			window.removeEventListener(PREVIEW_EVENT, onPreviewConfig as EventListener);
		};
	}, []);

	const getPreviewConfig = useCallback(() => {
		const sharedIconUrl = liveConfig.logoIcon || liveConfig.bubbleIcon || "/api/widget/preview-icon";
		const primaryColor =
			liveConfig.primaryColor ||
			liveConfig.bannerColor ||
			liveConfig.userChatColor ||
			liveConfig.sendColor ||
			liveConfig.floatingBtn ||
			"#121212";
		const headerTitle = liveConfig.headerTitle || liveConfig.bannerText || "Text Support";
		const welcomeMessage = liveConfig.welcomeMessage || liveConfig.primaryText || "Hi! What can I help you with today?";
		return {
			apiUrl: widget?.apiBaseUrl || "",
			apiBaseUrl: widget?.apiBaseUrl || "",
			widgetKey: widget?.widgetKey || "",
			headerTitle,
			welcomeMessage,
			placeholderText: "Type your message...",
			bannerTextColor: liveConfig.bannerTextColor || "#ffffff",
			bannerColor: primaryColor,
			sendColor: primaryColor,
			userChatColor: primaryColor,
			closeButtonColor: "#ffffff",
			botColor: "#ff6699",
			floatingBtn: primaryColor,
			floatingType: normalizeFloatingType(liveConfig.floatingType),
			bubbleIcon: sharedIconUrl,
			logoIcon: sharedIconUrl,
			defaultLanguage: liveConfig.defaultLanguage || "en",
			originToken: widget?.previewOriginToken || "",
			autoOpen: Boolean(liveConfig.autoOpen),
			introTitle: liveConfig.introTitle || "Witzo AI",
			introMessage:
				liveConfig.introMessage || "We're ready to help. Ask anything, from quick questions to complex topics.",
			introHelpOptionOneText: liveConfig.introHelpOptionOneText || "How Witzo works",
			introHelpOptionOneUrl: liveConfig.introHelpOptionOneUrl || "",
			introHelpOptionTwoText: liveConfig.introHelpOptionTwoText || "Explore AI features",
			introHelpOptionTwoUrl: liveConfig.introHelpOptionTwoUrl || "",
			introPrimaryButtonText: "Let's Chat!",
			introPrimaryButtonBackgroundColor:
				liveConfig.introPrimaryButtonBackgroundColor || liveConfig.introPrimaryButtonColor || "#121212",
			introSecondaryButtonBackgroundColor:
				liveConfig.introSecondaryButtonBackgroundColor || liveConfig.introSecondaryButtonColor || "#f3f4f6",
			showQuickOptions: liveConfig.showQuickOptions !== false,
			showIntroScreen: liveConfig.showIntroScreen !== false,
		};
	}, [liveConfig, widget]);

	const getPreviewConfigRef = useRef(getPreviewConfig);

	useEffect(() => {
		getPreviewConfigRef.current = getPreviewConfig;
	}, [getPreviewConfig]);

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
				botColor: "bot-color",
				floatingBtn: "launcher-color",
				floatingType: "launcher-type",
				bubbleIcon: "launcher-icon-url",
				logoIcon: "header-logo-url",
				defaultLanguage: "default-language",
				originToken: "origin-token",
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
				showQuickOptions: "show-quick-options",
				showIntroScreen: "show-intro-screen",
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
			if (patch.defaultLanguage != null) {
				const nextLanguage =
					String(patch.defaultLanguage || "en")
						.trim()
						.toLowerCase() || "en";
				if (widgetEl.config) widgetEl.config.defaultLanguage = nextLanguage;
				widgetEl.selectedLanguage = nextLanguage;
				widgetEl.hasStartedChat = true;

				if (typeof widgetEl.showIntroScreen === "function") {
					widgetEl.showIntroScreen(false, false);
				} else if (typeof widgetEl.startChatFromIntro === "function") {
					widgetEl.startChatFromIntro();
				}

				if (typeof widgetEl.handleLanguageSelect === "function") {
					widgetEl.handleLanguageSelect(nextLanguage);
				} else {
					const pillCode = shadow.getElementById("langPillCode");
					if (pillCode) pillCode.textContent = nextLanguage.slice(0, 2).toUpperCase();
					shadow.querySelectorAll(".lang-dropdown-item").forEach((node) => {
						const item = node as HTMLElement;
						item.classList.toggle("active", item.getAttribute("data-code") === nextLanguage);
					});
				}
			}
			if (patch.welcomeMessage != null) {
				const nextMessage = String(patch.welcomeMessage || "");
				// Set primaryText BEFORE displayDefaultMessage() so it renders with the correct value
				if (widgetEl.config) {
					widgetEl.config.primaryText = nextMessage;
				}
				const messagesContainer = shadow.getElementById("textMessagesArea") as HTMLElement | null;
				const firstBotMessage = messagesContainer?.querySelector(".chat-bubble-ai .md-content") as HTMLElement | null;
				const firstBotWrapper = messagesContainer?.querySelector(".chat-message") as HTMLElement | null;
				const renderedMessage =
					typeof widgetEl.parseMarkdown === "function" ? widgetEl.parseMarkdown(nextMessage) : nextMessage;

				if (!nextMessage && firstBotWrapper) {
					firstBotWrapper.remove();
				} else if (firstBotMessage) {
					firstBotMessage.innerHTML = renderedMessage;
				} else if (messagesContainer && nextMessage && typeof widgetEl.displayDefaultMessage === "function") {
					widgetEl.displayDefaultMessage();
				}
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
			if (patch.autoOpen != null && typeof widgetEl.toggleChat === "function") {
				const shouldOpen = Boolean(patch.autoOpen);
				if (shouldOpen && !widgetEl.isOpen) widgetEl.toggleChat();
				if (!shouldOpen && widgetEl.isOpen) widgetEl.toggleChat();
			}
			if (patch.showQuickOptions != null) {
				const show = patch.showQuickOptions !== false && patch.showQuickOptions !== "false";
				const helpLinks = shadow.querySelector(".help-links-list") as HTMLElement | null;
				if (helpLinks) helpLinks.style.display = show ? "" : "none";
			}
			if (patch.showIntroScreen != null) {
				const show = patch.showIntroScreen !== false && patch.showIntroScreen !== "false";
				if (widgetEl.config) widgetEl.config.showIntroScreen = show;
				widgetEl.hasStartedChat = !show;
				if (typeof widgetEl.showIntroScreen === "function") widgetEl.showIntroScreen(show);
			}
			if (patch.logoIcon != null) {
				const logoUrl = String(patch.logoIcon || "").trim();
				const displayIconUrl = logoUrl || getDefaultPreviewIconUrl();
				const headerIconWrap = shadow.querySelector(".chat-icon") as HTMLElement | null;
				const currentHeaderLogo = shadow.getElementById("logoIcon") as HTMLImageElement | null;
				if (headerIconWrap && displayIconUrl) {
					const nextLogo = currentHeaderLogo || document.createElement("img");
					nextLogo.id = "logoIcon";
					nextLogo.alt = "Logo";
					nextLogo.src = displayIconUrl;
					if (!currentHeaderLogo) headerIconWrap.replaceChildren(nextLogo);
				}

				const botIconWrappers = shadow.querySelectorAll(".bot-msg-chat-icon");
				botIconWrappers.forEach((wrap) => {
					const container = wrap as HTMLElement;
					const existingImg = container.querySelector("img") as HTMLImageElement | null;
					if (!displayIconUrl) return;
					const nextLogo = existingImg || document.createElement("img");
					nextLogo.alt = "Logo";
					nextLogo.src = displayIconUrl;
					if (!existingImg) container.replaceChildren(nextLogo);
				});

				const introImage = shadow.querySelector(".intro-image") as HTMLImageElement | null;
				if (introImage) introImage.src = displayIconUrl;

				if (widgetEl.config) widgetEl.config.logoIcon = logoUrl || null;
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

	const syncPreviewScreen = useCallback((widgetEl: WitzoChatElement, screen: PreviewScreen) => {
		if (!widgetEl) return;

		if (!widgetEl.isOpen && typeof widgetEl.toggleChat === "function") {
			widgetEl.toggleChat();
		}

		const introEnabled = widgetEl.config?.showIntroScreen !== false;
		if (!introEnabled) {
			widgetEl.hasStartedChat = true;
			if (typeof widgetEl.showIntroScreen === "function") {
				widgetEl.showIntroScreen(false, false);
				return;
			}
			if (typeof widgetEl.startChatFromIntro === "function") {
				widgetEl.startChatFromIntro();
			}
			return;
		}

		if (screen === "intro") {
			widgetEl.hasStartedChat = false;
			if (typeof widgetEl.showIntroScreen === "function") {
				widgetEl.showIntroScreen(true, false);
			}
			return;
		}

		widgetEl.hasStartedChat = true;
		if (typeof widgetEl.showIntroScreen === "function") {
			widgetEl.showIntroScreen(false, false);
			return;
		}
		if (typeof widgetEl.startChatFromIntro === "function") {
			widgetEl.startChatFromIntro();
		}
	}, []);

	const highlightPreviewField = useCallback(
		(widgetEl: WitzoChatElement, field: string | null) => {
			const shadow = widgetEl.shadowRoot as ShadowRoot | null;
			if (!shadow) return;

			shadow.querySelectorAll("[data-dashboard-highlight='true']").forEach((node) => {
				const element = node as HTMLElement;
				delete element.dataset.dashboardHighlight;
				element.style.outline = "";
				element.style.boxShadow = "";
				element.style.borderRadius = "";
			});

			if (!field) return;

			const selectorMap: Record<string, string[]> = {
				headerTitle: ["#banner-text"],
				welcomeMessage: ["#textMessagesArea .chat-bubble-ai"],
				placeholderText: ["#textMessageInput"],
				defaultLanguage: ["#langPillBtn"],
				floatingType: ["#floating-btn"],
				widgetIcon: [".chat-icon", ".intro-image", "#floating-btn"],
				introTitle: ["#introTitle"],
				introMessage: ["#introMessage"],
				introPrimaryButtonText: ["#introStartBtn"],
				introSecondaryButtonText: ["#introBrowseBtn"],
				introHelpOptionOneText: ["#introHelpOptionOne"],
				introHelpOptionOneUrl: ["#introHelpOptionOne"],
				introHelpOptionTwoText: ["#introHelpOptionTwo"],
				introHelpOptionTwoUrl: ["#introHelpOptionTwo"],
				autoOpen: ["#introScreen"],
				primaryColor: ["#banner-text", "#introStartBtn", "#textSendButton"],
				bannerTextColor: ["#banner-text"],
				introPrimaryButtonBackgroundColor: ["#introStartBtn"],
				introSecondaryButtonBackgroundColor: ["#introBrowseBtn"],
				botColor: ["#chatMainView"],
			};

			const fallbackSelector = previewScreen === "intro" ? "#introScreen" : "#chatMainView";
			const selectors = selectorMap[field] ?? [fallbackSelector];

			selectors.forEach((selector) => {
				shadow.querySelectorAll(selector).forEach((node) => {
					const element = node as HTMLElement;
					element.dataset.dashboardHighlight = "true";
					element.style.outline = "2px solid rgba(251, 156, 135, 0.95)";
					element.style.outlineOffset = "7px";
					element.style.boxShadow = "0 0 60px 2px rgba(251, 156, 135, 0.18)";
					element.style.borderRadius = element.style.borderRadius || "10px";
				});
			});
		},
		[previewScreen],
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
		const initialPreviewConfig = getPreviewConfigRef.current();
		applyPreviewPatch(el, initialPreviewConfig);
		previewConfigRef.current = initialPreviewConfig;
		lastPreviewScreenRef.current = "chat";
		setIsPreviewBooting(false);
	}, [widget, applyPreviewPatch]);

	useEffect(() => {
		if (!widget?.widgetKey) return;
		setIsPreviewBooting(true);

		const initPreview = () => mountPreviewWidget();

		if (customElements.get("witzo-chat")) {
			initPreview();
			return;
		}

		const scriptSrc = "/api/widget/preview-script";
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
	}, [widget?.widgetKey, mountPreviewWidget]);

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
		previewConfigRef.current = { ...previousConfig, ...patch };
	}, [liveConfig, widget, getPreviewConfig, applyPreviewPatch]);

	useEffect(() => {
		const el = previewWidgetRef.current;
		if (!el || !widget) return;

		const timeoutId = window.setTimeout(() => {
			const shouldSwitchScreen = lastPreviewScreenRef.current !== previewScreen;
			if (shouldSwitchScreen) {
				syncPreviewScreen(el, previewScreen);
				lastPreviewScreenRef.current = previewScreen;
			}

			window.setTimeout(
				() => {
					highlightPreviewField(el, activeField);
				},
				shouldSwitchScreen ? 90 : 0,
			);
		}, 40);

		return () => window.clearTimeout(timeoutId);
	}, [activeField, highlightPreviewField, previewScreen, syncPreviewScreen, widget]);

	return (
		<>
			<div className="w-full relative top-0 h-screen min-h-[500px]">
				<Image src={IMAGE_URLS.CUSTOMIZED_BG} alt="Dashboard Background" fill priority className="object-cover" />
				{/* <Image
					src={IMAGE_URLS.DASHBOARD_STEP_BG_ELEMENT}
					alt="Dashboard Background"
					fill
					priority
					className="float-rotate object-cover z-10 opacity-80"
				/> */}

				<div
					ref={previewHostRef}
					className="w-full h-full relative right-[2%] bottom-[10%] md:bottom-auto z-20 scale-95"
				/>
				{isPreviewBooting && (
					<div className="absolute inset-0 flex items-center justify-center bg-white/70 backdrop-blur-sm">
						<div className="flex items-center gap-2 text-gray-700">
							<Loader2 className="h-5 w-5 animate-spin text-blue-600" />
							<span>Loading live preview...</span>
						</div>
					</div>
				)}
			</div>

			<style>{`
        @keyframes di1-fade-up {
          0% { opacity: 0; transform: translateY(12px); }
          100% { opacity: 1; transform: translateY(0); }
        }
        @keyframes di1-pulse {
          0%, 100% { transform: scale(1); opacity: 0.72; }
          50% { transform: scale(1.06); opacity: 1; }
        }
        @keyframes ring-scale-rotate {
          0% { transform: scale(0.95) rotate(0deg); }
          50% { transform: scale(1) rotate(180deg); }
          100% { transform: scale(0.95) rotate(360deg); }
        }
        @keyframes float-rotate {
          0% { transform: translateY(0px) scale(0.98); opacity: 0.7; }
          50% { transform: translateY(-8px) scale(1); opacity: 0.9;  }
          100% { transform: translateY(0px) scale(0.98); opacity: 0.7; }
        }
        .di1-anim-in { animation: di1-fade-up 1500ms cubic-bezier(.2,.8,.2,1) both; }
        .di1-pulse { animation: di1-pulse 1500ms ease-in-out infinite; }
        .ring-scale-rotate { animation: ring-scale-rotate 3s ease-in-out infinite; }
        .float-rotate { animation: float-rotate 6s ease-in-out infinite; }
      `}</style>
		</>
	);
}
