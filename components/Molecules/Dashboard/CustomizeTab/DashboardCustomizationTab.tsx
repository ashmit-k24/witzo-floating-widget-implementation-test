"use client";

import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { SUPPORTED_CHAT_LANGUAGES } from "@/constants/languages.constants";
import { useCharacterLimitField } from "@/hooks/useCharacterLimitField";
import { getActiveScrapeSessionJob, getPersistedPendingScrapeUrl } from "@/lib/scrapeSessionState";
import { getSharedWidgetIconUrl, shouldApplyResolvedFavicon } from "@/lib/widgetIconAutofill";
import { useFetchSources } from "@/providers/webScraper";
import {
	ALLOWED_DOMAINS_INPUT_MAX_LENGTH,
	HEADER_TITLE_MAX_LENGTH,
	INTRO_ACTION_TEXT_MAX_LENGTH,
	INTRO_MESSAGE_MAX_LENGTH,
	INTRO_TITLE_MAX_LENGTH,
	PLACEHOLDER_TEXT_MAX_WORDS,
	useCreateWidget,
	useUpdateWidget,
	useWidgetFavicon,
	useWidget,
	type WidgetConfig,
} from "@/providers/widget";
import {
	ArrowLeft,
	ChevronDown,
	Eye,
	Languages,
	Layout,
	Loader2,
	Palette,
	Save,
	Settings,
	Sliders,
	SlidersHorizontal,
} from "lucide-react";
import { useCallback, useEffect, useMemo, useRef, useState } from "react";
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

interface WitzoChatElement extends HTMLElement {
	config?: {
		logoIcon?: string | null;
		bubbleIcon?: string | null;
		floatingType?: string;
		defaultLanguage?: string | null;
		showQuickOptions?: boolean;
		showIntroScreen?: boolean;
		primaryText?: string | null;
	};
	selectedLanguage?: string;
	hasStartedChat?: boolean;
	isOpen?: boolean;
	toggleChat?: () => void;
	handleLanguageSelect?: (code?: string) => void;
	updateFloatingType?: (type: string) => void;
	showIntroScreen?: (visible: boolean, animate?: boolean) => void;
	startChatFromIntro?: () => void;
	displayDefaultMessage?: () => void;
	parseMarkdown?: (text: string) => string;
}

const getDefaultPreviewIconUrl = () => "/api/widget/preview-icon";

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
	showQuickOptions: false,
	showIntroScreen: false,
	introTitle: "Witzo AI",
	introMessage: "We're ready to help. Ask anything, from quick questions to complex topics.",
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

export default function DashboardCustomizationTab({ onBack, onNext, mode = "wizard" }: Step2WidgetCustomizationProps) {
	const { data: widget, isLoading: isLoadingWidget } = useWidget();
	const { data: sourcesData, isLoading: isLoadingSources } = useFetchSources();
	const { mutate: createWidget, isPending: isCreating } = useCreateWidget();
	const { mutate: updateWidget, isPending: isUpdating } = useUpdateWidget();

	const [widgetName, setWidgetName] = useState("My Chatbot");
	const [allowedDomainsInput, setAllowedDomainsInput] = useState("");

	const [config, setConfig] = useState<WidgetConfig>(DEFAULT_DASHBOARD_WIDGET_CONFIG);

	const autoCreateAttemptedRef = useRef(false);
	const hasUserTouchedIconRef = useRef(false);
	const [isPreparingWidget, setIsPreparingWidget] = useState(false);
	const [autoCreateFailed, setAutoCreateFailed] = useState(false);
	const previewHostRef = useRef<HTMLDivElement>(null);
	const previewWidgetRef = useRef<WitzoChatElement | null>(null);
	const previewConfigRef = useRef<Record<string, unknown>>({});
	const latestPreviewConfigRef = useRef<Record<string, unknown>>({});
	const [isPreviewBooting, setIsPreviewBooting] = useState(true);
	const pendingTrainingUrl = getPersistedPendingScrapeUrl() ?? getActiveScrapeSessionJob()?.url ?? null;
	const websiteRootUrl = sourcesData?.websites?.[0]?.rootUrl ?? pendingTrainingUrl;
	const sharedIconUrl = getSharedWidgetIconUrl(config);
	const { data: resolvedFavicon } = useWidgetFavicon(websiteRootUrl, Boolean(websiteRootUrl && !sharedIconUrl));
	const autoGeneratedWidgetName =
		deriveWidgetNameFromUrl(websiteRootUrl) ||
		deriveWidgetNameFromUrl(widget?.installedDomain) ||
		deriveWidgetNameFromUrl(widget?.allowedDomains?.[0]) ||
		(isGenericWidgetName(widget?.widgetName) ? "" : widget?.widgetName) ||
		"website-assistant";

	// Load existing widget config
	useEffect(() => {
		if (widget) {
			setWidgetName(autoGeneratedWidgetName);
			setAllowedDomainsInput(serializeAllowedDomains(widget.allowedDomains));
			setConfig((prev) => hydrateDashboardConfig(widget.widgetConfig || {}, prev));
		}
	}, [autoGeneratedWidgetName, widget]);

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

	// Ensure widget exists before showing customization + preview
	useEffect(() => {
		if (isLoadingWidget || isLoadingSources || widget || autoCreateAttemptedRef.current || autoCreateFailed) return;
		autoCreateAttemptedRef.current = true;
		setIsPreparingWidget(true);

		const widgetData = {
			widgetName: autoGeneratedWidgetName,
			allowedDomains: parseAllowedDomains(allowedDomainsInput),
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
	}, [
		autoCreateFailed,
		autoGeneratedWidgetName,
		allowedDomainsInput,
		config,
		createWidget,
		isLoadingSources,
		isLoadingWidget,
		widget,
	]);

	const handleConfigChange = (key: keyof WidgetConfig, value: unknown) => {
		setConfig((prev) => ({ ...prev, [key]: value }));
	};

	const isQuickOptionsLocked = Boolean(config.showIntroScreen);

	const handleShowIntroScreenToggle = () => {
		setConfig((prev) => {
			const nextShowIntroScreen = !prev.showIntroScreen;
			return {
				...prev,
				showIntroScreen: nextShowIntroScreen,
				showQuickOptions: nextShowIntroScreen ? true : prev.showQuickOptions,
			};
		});
	};

	const handleShowQuickOptionsToggle = () => {
		if (isQuickOptionsLocked) {
			return;
		}
		handleConfigChange("showQuickOptions", !config.showQuickOptions);
	};

	const handleSharedIconChange = (url: string) => {
		hasUserTouchedIconRef.current = true;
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
		onValueChange: (value) => handleConfigChange("headerTitle", value),
		showHelperOnlyOnFocus: true,
	});

	const introTitleField = useCharacterLimitField<HTMLInputElement>({
		fieldLabel: "Intro Title",
		maxLength: INTRO_TITLE_MAX_LENGTH,
		value: String(config.introTitle || ""),
		onValueChange: (value) => handleConfigChange("introTitle", value),
		showHelperOnlyOnFocus: true,
	});

	const introMessageField = useCharacterLimitField<HTMLInputElement>({
		fieldLabel: "Intro Message",
		maxLength: INTRO_MESSAGE_MAX_LENGTH,
		value: String(config.introMessage || ""),
		onValueChange: (value) => handleConfigChange("introMessage", value),
		showHelperOnlyOnFocus: true,
	});

	const placeholderTextField = useCharacterLimitField<HTMLInputElement>({
		fieldLabel: "Placeholder Text",
		maxLength: PLACEHOLDER_TEXT_MAX_WORDS,
		value: String(config.placeholderText || ""),
		onValueChange: (value) => handleConfigChange("placeholderText", value),
		limitType: "words",
		showHelperOnlyOnFocus: true,
	});

	const validateIntroScreenRequirements = useCallback(() => {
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
	}, [config]);

	const introPrimaryButtonTextField = useCharacterLimitField<HTMLInputElement>({
		fieldLabel: "Let's Chat Button Text",
		maxLength: INTRO_ACTION_TEXT_MAX_LENGTH,
		value: String(config.introPrimaryButtonText || ""),
		onValueChange: (value) => handleConfigChange("introPrimaryButtonText", value),
		showHelperOnlyOnFocus: true,
	});

	useEffect(() => {
		if (config.showIntroScreen && !config.showQuickOptions) {
			setConfig((prev) => ({ ...prev, showQuickOptions: true }));
		}
	}, [config.showIntroScreen, config.showQuickOptions]);

	const introHelpOptionOneTextField = useCharacterLimitField<HTMLInputElement>({
		fieldLabel: "Quick Option 1 Text",
		maxLength: INTRO_ACTION_TEXT_MAX_LENGTH,
		value: String(config.introHelpOptionOneText || ""),
		onValueChange: (value) => handleConfigChange("introHelpOptionOneText", value),
		showHelperOnlyOnFocus: true,
	});

	const introHelpOptionTwoTextField = useCharacterLimitField<HTMLInputElement>({
		fieldLabel: "Quick Option 2 Text",
		maxLength: INTRO_ACTION_TEXT_MAX_LENGTH,
		value: String(config.introHelpOptionTwoText || ""),
		onValueChange: (value) => handleConfigChange("introHelpOptionTwoText", value),
		showHelperOnlyOnFocus: true,
	});

	useEffect(() => {
		window.dispatchEvent(new CustomEvent<WidgetConfig>(PREVIEW_EVENT, { detail: config }));
	}, [config]);

	const previewConfig = useMemo(() => {
		const sharedIconUrl = config.logoIcon || config.bubbleIcon || "/api/widget/preview-icon";
		const primaryColor =
			config.primaryColor ||
			config.bannerColor ||
			config.userChatColor ||
			config.sendColor ||
			config.floatingBtn ||
			"#121212";
		const headerTitle = config.headerTitle || config.bannerText || "Text Support";
		const welcomeMessage = config.welcomeMessage || config.primaryText || "Hi! What can I help you with today?";
		return {
			apiUrl: widget?.apiBaseUrl || "",
			apiBaseUrl: widget?.apiBaseUrl || "",
			widgetKey: widget?.widgetKey || "",
			headerTitle,
			welcomeMessage,
			placeholderText: config.placeholderText || "Type your message...",
			bannerTextColor: config.bannerTextColor || "#ffffff",
			bannerColor: primaryColor,
			sendColor: primaryColor,
			userChatColor: primaryColor,
			closeButtonColor: "#ffffff",
			botColor: config.botColor || "#ff6699",
			floatingBtn: primaryColor,
			floatingType: normalizeFloatingType(config.floatingType),
			bubbleIcon: sharedIconUrl,
			logoIcon: sharedIconUrl,
			defaultLanguage: config.defaultLanguage || "en",
			originToken: widget?.previewOriginToken || "",
			autoOpen: Boolean(config.autoOpen),
			showQuickOptions: Boolean(config.showQuickOptions),
			showIntroScreen: Boolean(config.showIntroScreen),
			introTitle: config.introTitle || "Witzo AI",
			introMessage: config.introMessage || "We're ready to help. Ask anything, from quick questions to complex topics.",
			introHelpOptionOneText: config.introHelpOptionOneText || "How Witzo works",
			introHelpOptionOneUrl: config.introHelpOptionOneUrl || "",
			introHelpOptionTwoText: config.introHelpOptionTwoText || "Explore AI features",
			introHelpOptionTwoUrl: config.introHelpOptionTwoUrl || "",
			introPrimaryButtonText: config.introPrimaryButtonText || "Let's Chat!",
			introPrimaryButtonBackgroundColor:
				config.introPrimaryButtonBackgroundColor || config.introPrimaryButtonColor || "#121212",
			introSecondaryButtonBackgroundColor:
				config.introSecondaryButtonBackgroundColor || config.introSecondaryButtonColor || "#f3f4f6",
		};
	}, [config, widget]);

	useEffect(() => {
		latestPreviewConfigRef.current = previewConfig;
	}, [previewConfig]);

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
				showQuickOptions: "show-quick-options",
				showIntroScreen: "show-intro-screen",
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
				if (widgetEl.config) {
					widgetEl.config.primaryText = nextMessage;
				}
				const messagesContainer = shadow.getElementById("textMessagesArea") as HTMLElement | null;
				const firstBotMessage = messagesContainer?.querySelector(".chat-bubble-ai .md-content") as HTMLElement | null;
				const firstBotWrapper = messagesContainer?.querySelector(".chat-message") as HTMLElement | null;
				const renderedMessage =
					typeof widgetEl.parseMarkdown === "function" ? widgetEl.parseMarkdown(nextMessage) : nextMessage;

				if (messagesContainer) {
					const allBotMessages = messagesContainer.querySelectorAll(".chat-bubble-ai .md-content");
					if (allBotMessages.length > 0) {
						// Update first one
						(allBotMessages[0] as HTMLElement).innerHTML = renderedMessage;
						// Remove others
						for (let i = 1; i < allBotMessages.length; i++) {
							const wrapper = allBotMessages[i].closest(".chat-message") as HTMLElement | null;
							if (wrapper) wrapper.remove();
							else allBotMessages[i].remove();
						}
					} else if (nextMessage && typeof widgetEl.displayDefaultMessage === "function") {
						widgetEl.displayDefaultMessage();
					}
				}
			}
			if (patch.showQuickOptions != null) {
				const shouldShowQuickOptions = Boolean(patch.showQuickOptions);
				if (widgetEl.config) {
					widgetEl.config.showQuickOptions = shouldShowQuickOptions;
				}
				const quickOptions = shadow.querySelector(".help-links-list");
				if (quickOptions) {
					quickOptions.classList.toggle("hidden", !shouldShowQuickOptions);
				}
			}
			if (patch.showIntroScreen != null) {
				const shouldShowIntro = Boolean(patch.showIntroScreen);
				if (widgetEl.config) {
					widgetEl.config.showIntroScreen = shouldShowIntro;
				}
				widgetEl.hasStartedChat = !shouldShowIntro;
				if (typeof widgetEl.showIntroScreen === "function") {
					widgetEl.showIntroScreen(shouldShowIntro, false);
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

	const mountPreviewWidget = useCallback(() => {
		if (!widget || !previewHostRef.current) return;
		const host = previewHostRef.current;
		host.innerHTML = "";
		const el = document.createElement("witzo-chat") as WitzoChatElement;
		el.setAttribute("preview-mode", "embedded");
		const initialPreviewConfig = latestPreviewConfigRef.current;
		// Set ALL attributes BEFORE appending so connectedCallback reads them all correctly
		const preInitAttrMap: Record<string, string> = {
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
			showQuickOptions: "show-quick-options",
			showIntroScreen: "show-intro-screen",
			introTitle: "intro-title",
			introMessage: "intro-message",
			introHelpOptionOneText: "intro-help-option-one-text",
			introHelpOptionOneUrl: "intro-help-option-one-url",
			introHelpOptionTwoText: "intro-help-option-two-text",
			introHelpOptionTwoUrl: "intro-help-option-two-url",
			introPrimaryButtonText: "intro-primary-button-text",
			introPrimaryButtonBackgroundColor: "intro-primary-button-background-color",
			introSecondaryButtonBackgroundColor: "intro-secondary-button-background-color",
		};
		Object.entries(initialPreviewConfig).forEach(([key, value]) => {
			const attr = preInitAttrMap[key];
			if (!attr || value === undefined || value === null) return;
			el.setAttribute(attr, String(value));
		});
		host.appendChild(el);
		previewWidgetRef.current = el;
		previewConfigRef.current = {};
		const { welcomeMessage: _, ...initialPatch } = initialPreviewConfig;
		applyPreviewPatch(el, initialPatch as Record<string, unknown>);
		previewConfigRef.current = initialPreviewConfig;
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
		const nextConfig = previewConfig;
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
	}, [previewConfig, widget, applyPreviewPatch]);

	const handleSave = () => {
		if (allowedDomainsField.error) {
			toast.error(allowedDomainsField.error);
			return;
		}
		if (!validateIntroScreenRequirements()) {
			return;
		}

		const normalizedConfig = getNormalizedConfig(config);
		const widgetData = {
			widgetName,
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
		if (!validateIntroScreenRequirements()) {
			return;
		}

		const normalizedConfig = getNormalizedConfig(config);
		const widgetData = {
			widgetName,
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

	const isPending = isCreating || isUpdating;
	const hasWidget = Boolean(widget);

	if (isLoadingWidget) {
		return (
			<div className="flex items-center justify-center min-h-100">
				<Loader2 className="h-8 w-8 animate-spin text-blue-600" />
				<span className="ml-3 text-gray-600">Loading widget configuration...</span>
			</div>
		);
	}

	if (!widget && (isPreparingWidget || isCreating)) {
		return (
			<div className="flex items-center justify-center min-h-100">
				<Loader2 className="h-8 w-8 animate-spin text-blue-600" />
				<span className="ml-3 text-gray-600">Preparing widget customization...</span>
			</div>
		);
	}

	if (!widget && autoCreateFailed) {
		return (
			<div className="flex flex-col items-center justify-center min-h-100 gap-4">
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
		<div className="w-full">
			<div className="grid grid-cols-1 lg:grid-cols-2 gap-8 items-start">
				{/* Configuration Panel */}
				<div className="">
					<Accordion type="multiple" defaultValue={["basic", "appearance"]} className="space-y-4">
						{/* ---------------- Basic Settings ---------------- */}
						<AccordionItem
							value="basic"
							className="border border-gray-200 dark:border-[#2A2A2A] bg-[#F3F4F8] dark:bg-[#121212] rounded-xl overflow-hidden !shadow-[0px] !p-0"
						>
							<AccordionTrigger className="hover:no-underline px-5 pb-4 pt-2 shadow-none! [&_svg_path]:!stroke-black dark:[&_svg_path]:!stroke-white">
								<div className="flex items-center gap-3">
									<div className="p-2 rounded-lg bg-[#8280FF]/10">
										<Settings className="w-5 h-5 text-[#8280FF]" strokeWidth={1.5} />
									</div>
									<span className="text-lg font-medium dark:text-white text-[#202224]">Basic Settings</span>
								</div>
							</AccordionTrigger>

							<AccordionContent className="px-5 pb-6">
								<div className="space-y-5 pt-2">
									<div className="grid grid-cols-1 gap-4">
										<div className="space-y-2">
											<Label htmlFor="widgetName" className="dark:text-white/70 text-black font-medium">
												Widget Name
											</Label>
											<Input
												id="widgetName"
												value={widgetName}
												onChange={(e) => setWidgetName(e.target.value)}
												className="bg-white focus:shadow-[0px] dark:bg-[#0A0A0A] border-gray-200 dark:border-[#2A2A2A] h-11"
												placeholder="Enter widget name"
											/>
										</div>

										<div className="space-y-2">
											<Label htmlFor="allowedDomains" className="dark:text-white/70 text-black font-medium">
												Allowed Domains
											</Label>
											<Textarea
												id="allowedDomains"
												value={allowedDomainsInput}
												{...allowedDomainsField.inputProps}
												className="bg-white focus:shadow-[0px] dark:bg-[#0A0A0A] border-gray-200 dark:border-[#2A2A2A] min-h-27.5"
												placeholder={"example.com\nsub.example.com\n*.example.com"}
											/>
											{allowedDomainsField.isWarning ? (
												<p className="text-xs text-amber-600 dark:text-amber-400">{allowedDomainsField.helperText}</p>
											) : (
												<p className="text-xs text-[#202224] dark:text-white/55">
													Leave empty to allow the widget on any website. Add one domain per line or comma-separated.{" "}
													{allowedDomainsField.helperText}
												</p>
											)}
										</div>

										<div className="space-y-2">
											<Label htmlFor="headerTitle" className="dark:text-white/70 text-black font-medium">
												Header Title
											</Label>
											<Input
												id="headerTitle"
												value={config.headerTitle}
												{...headerTitleField.inputProps}
												className="bg-white focus:shadow-[0px] dark:bg-[#0A0A0A] border-gray-200 dark:border-[#2A2A2A] h-11"
											/>
											{headerTitleField.showHelper ? (
												headerTitleField.isWarning ? (
													<p className="text-xs text-amber-600 dark:text-amber-400">{headerTitleField.helperText}</p>
												) : (
													<p className="text-xs text-[#202224]/60 dark:text-white/55">{headerTitleField.helperText}</p>
												)
											) : null}
										</div>

										<div className="space-y-2">
											<Label htmlFor="welcomeMessage" className="dark:text-white/70 text-black font-medium">
												First Chat Message
											</Label>
											<Input
												id="welcomeMessage"
												value={config.welcomeMessage}
												onChange={(e) => handleConfigChange("welcomeMessage", e.target.value)}
												className="bg-white focus:shadow-[0px] dark:bg-[#0A0A0A] border-gray-200 dark:border-[#2A2A2A] h-11"
											/>
										</div>

										<div className="space-y-2">
											<Label htmlFor="placeholderText" className="dark:text-white/70 text-black font-medium">
												Placeholder Text
											</Label>
											<Input
												id="placeholderText"
												value={config.placeholderText}
												{...placeholderTextField.inputProps}
												className="bg-white focus:shadow-[0px] dark:bg-[#0A0A0A] border-gray-200 dark:border-[#2A2A2A] h-11"
											/>
											{placeholderTextField.showHelper ? (
												placeholderTextField.isWarning ? (
													<p className="text-xs text-amber-600 dark:text-amber-400">
														{placeholderTextField.helperText}
													</p>
												) : (
													<p className="text-xs text-[#202224]/60 dark:text-white/55">
														{placeholderTextField.helperText}
													</p>
												)
											) : null}
										</div>
									</div>

									<div className="grid grid-cols-1 md:grid-cols-2 gap-4">
										<div className="space-y-2">
											<Label htmlFor="defaultLanguage" className="dark:text-white/70 text-black font-medium">
												Default Language
											</Label>
											<div className="relative">
												<Languages className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400 pointer-events-none" />
												<ChevronDown className="absolute right-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400 pointer-events-none" />
												<select
													id="defaultLanguage"
													value={config.defaultLanguage || "en"}
													onChange={(e) => handleConfigChange("defaultLanguage", e.target.value)}
													className="pl-9 pr-10 h-11 border border-gray-200 dark:border-[#2A2A2A] w-full rounded-md bg-white dark:bg-[#0A0A0A] text-sm focus:outline-none dark:text-white appearance-none"
												>
													{SUPPORTED_CHAT_LANGUAGES.map((language) => (
														<option key={language.code} value={language.code}>
															{language.label}
														</option>
													))}
												</select>
											</div>
										</div>
									</div>

									<div className="space-y-2 pt-2">
										<Label className="dark:text-white/70 text-black font-medium">Widget Icon</Label>
										<div className="bg-white dark:bg-[#0A0A0A] border border-gray-200 dark:border-[#2A2A2A] rounded-lg p-4">
											<WidgetIconUploader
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

									<div className="border-t border-gray-200 dark:border-[#2A2A2A] pt-4 mt-6">
										<h4 className="text-sm font-semibold text-black dark:text-white/90 mb-4 flex items-center gap-2">
											<Sliders className="w-4 h-4 text-[#8280FF]" /> Intro Screen Settings
										</h4>

										<div className="grid grid-cols-2 gap-4 mt-4">
											<div className="space-y-2">
												<Label htmlFor="introPrimaryButtonText" className="dark:text-white/70 text-black font-medium">
													Start Button
												</Label>
												<Input
													id="introPrimaryButtonText"
													value={config.introPrimaryButtonText || ""}
													{...introPrimaryButtonTextField.inputProps}
													className="bg-white focus:shadow-[0px] dark:bg-[#0A0A0A] border-gray-200 dark:border-[#2A2A2A] h-11"
													placeholder="Let's Chat!"
												/>
												{introPrimaryButtonTextField.showHelper ? (
													introPrimaryButtonTextField.isWarning ? (
														<p className="text-xs text-amber-600 dark:text-amber-400">
															{introPrimaryButtonTextField.helperText}
														</p>
													) : (
														<p className="text-xs text-[#202224]/60 dark:text-white/55">
															{introPrimaryButtonTextField.helperText}
														</p>
													)
												) : null}
											</div>
										</div>
									</div>
								</div>
							</AccordionContent>
						</AccordionItem>

						{/* ---------------- Appearance ---------------- */}
						<AccordionItem
							value="appearance"
							className="border border-gray-200 dark:border-[#2A2A2A] bg-[#F3F4F8] dark:bg-[#121212] rounded-xl overflow-hidden !shadow-[0px] !p-0"
						>
							<AccordionTrigger className="hover:no-underline  px-5 pb-4 pt-2 shadow-none! [&_svg_path]:!stroke-black  dark:[&_svg_path]:!stroke-white">
								<div className="flex items-center gap-3">
									<div className="p-2 rounded-lg bg-[#3F90FF]/10">
										<Palette className="w-5 h-5 text-[#3F90FF]" strokeWidth={1.5} />
									</div>
									<span className="text-lg font-medium dark:text-white text-[#202224]">Appearance</span>
								</div>
							</AccordionTrigger>

							<AccordionContent className="px-5 pb-6">
								<div className="space-y-6 pt-2">
									<div className="grid grid-cols-1 md:grid-cols-2 gap-6">
										{/* Primary Color */}
										<div className="space-y-2">
											<Label className="dark:text-white/70 text-black font-medium">Primary Color</Label>
											<div className="flex gap-2">
												<div
													className="w-11 h-11 rounded-md border border-gray-200 dark:border-[#2A2A2A] shrink-0 overflow-hidden relative"
													style={{ backgroundColor: config.primaryColor }}
												>
													<input
														type="color"
														value={config.primaryColor}
														onChange={(e) => handleConfigChange("primaryColor", e.target.value)}
														className="absolute inset-0 opacity-0 cursor-pointer w-full h-full"
													/>
												</div>
												<Input
													value={config.primaryColor}
													onChange={(e) => handleConfigChange("primaryColor", e.target.value)}
													className="bg-white dark:bg-[#0A0A0A] border-gray-200 dark:border-[#2A2A2A] h-11 font-mono uppercase text-xs"
												/>
											</div>
										</div>

										{/* Header Text Color */}
										<div className="space-y-2">
											<Label className="dark:text-white/70 text-black font-medium">Header Text</Label>
											<div className="flex gap-2">
												<div
													className="w-11 h-11 rounded-md border border-gray-200 dark:border-[#2A2A2A] shrink-0 overflow-hidden relative"
													style={{ backgroundColor: config.bannerTextColor || "#ffffff" }}
												>
													<input
														type="color"
														value={config.bannerTextColor || "#ffffff"}
														onChange={(e) => handleConfigChange("bannerTextColor", e.target.value)}
														className="absolute inset-0 opacity-0 cursor-pointer w-full h-full"
													/>
												</div>
												<Input
													value={config.bannerTextColor || "#ffffff"}
													onChange={(e) => handleConfigChange("bannerTextColor", e.target.value)}
													className="bg-white dark:bg-[#0A0A0A] border-gray-200 dark:border-[#2A2A2A] h-11 font-mono uppercase text-xs"
												/>
											</div>
										</div>
									</div>

									<div className="grid grid-cols-1 md:grid-cols-2 gap-6 pt-2 border-t border-gray-200 dark:border-[#2A2A2A]">
										{/* Intro Let's Chat Button Color */}
										<div className="space-y-2">
											<Label className="dark:text-white/70 text-black font-medium">Start Button BG</Label>
											<div className="flex gap-2">
												<div
													className="w-11 h-11 rounded-md border border-gray-200 dark:border-[#2A2A2A] shrink-0 overflow-hidden relative"
													style={{
														backgroundColor:
															config.introPrimaryButtonBackgroundColor || config.introPrimaryButtonColor || "#121212",
													}}
												>
													<input
														type="color"
														value={
															config.introPrimaryButtonBackgroundColor || config.introPrimaryButtonColor || "#121212"
														}
														onChange={(e) => handleConfigChange("introPrimaryButtonBackgroundColor", e.target.value)}
														className="absolute inset-0 opacity-0 cursor-pointer w-full h-full"
													/>
												</div>
												<Input
													value={
														config.introPrimaryButtonBackgroundColor || config.introPrimaryButtonColor || "#121212"
													}
													onChange={(e) => handleConfigChange("introPrimaryButtonBackgroundColor", e.target.value)}
													className="bg-white dark:bg-[#0A0A0A] border-gray-200 dark:border-[#2A2A2A] h-11 font-mono uppercase text-xs"
												/>
											</div>
										</div>
									</div>
								</div>
							</AccordionContent>
						</AccordionItem>
						{/* ---------------- Advanced Options ---------------- */}
						<AccordionItem
							value="advanced"
							className="border border-gray-200 dark:border-[#2A2A2A] bg-[#F3F4F8] dark:bg-[#121212] rounded-xl overflow-hidden !shadow-[0px] !p-0"
						>
							<AccordionTrigger className="hover:no-underline px-5 pb-4 pt-2 shadow-none! [&_svg_path]:!stroke-black dark:[&_svg_path]:!stroke-white">
								<div className="flex items-center gap-3">
									<div className="p-2 rounded-lg bg-[#FF8C42]/10">
										<SlidersHorizontal className="w-5 h-5 text-[#FF8C42]" strokeWidth={1.5} />
									</div>
									<span className="text-lg font-medium dark:text-white text-[#202224]">Advanced Options</span>
								</div>
							</AccordionTrigger>

							<AccordionContent className="px-5 pb-6">
								<div className="space-y-3 pt-2">
									<p className="text-xs text-gray-500 dark:text-white/40">
										These settings control the first screen visitors see before chat starts.
									</p>

									<div className="space-y-2">
										<Label htmlFor="floatingType" className="dark:text-white/70 text-black font-medium">
											Floating Button Style
										</Label>
										<div className="relative">
											<Layout className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400 pointer-events-none" />
											<select
												id="floatingType"
												value={normalizeFloatingType(config.floatingType)}
												onChange={(e) => handleConfigChange("floatingType", e.target.value)}
												className="pl-9 h-11 border border-gray-200 dark:border-[#2A2A2A] w-full rounded-md bg-white dark:bg-[#0A0A0A] text-sm focus:outline-none dark:text-white appearance-none"
											>
												<option value="small">Small (Icon only)</option>
												<option value="compact">Compact (Icon + Label)</option>
											</select>
										</div>
									</div>

									<div className="space-y-2">
										<Label htmlFor="introTitle" className="dark:text-white/70 text-black font-medium">
											Intro Title
										</Label>
										<Input
											id="introTitle"
											value={config.introTitle || ""}
											{...introTitleField.inputProps}
											className="bg-white focus:shadow-[0px] dark:bg-[#0A0A0A] border-gray-200 dark:border-[#2A2A2A] h-11"
											placeholder="Witzo AI"
										/>
										{introTitleField.showHelper ? (
											introTitleField.isWarning ? (
												<p className="text-xs text-amber-600 dark:text-amber-400">{introTitleField.helperText}</p>
											) : (
												<p className="text-xs text-[#202224]/60 dark:text-white/55">{introTitleField.helperText}</p>
											)
										) : null}
									</div>

									<div className="space-y-2">
										<Label htmlFor="introMessage" className="dark:text-white/70 text-black font-medium">
											Intro Message
										</Label>
										<Input
											id="introMessage"
											value={config.introMessage || ""}
											{...introMessageField.inputProps}
											className="bg-white focus:shadow-[0px] dark:bg-[#0A0A0A] border-gray-200 dark:border-[#2A2A2A] h-11"
											placeholder="We're ready to help..."
										/>
										{introMessageField.showHelper ? (
											introMessageField.isWarning ? (
												<p className="text-xs text-amber-600 dark:text-amber-400">{introMessageField.helperText}</p>
											) : (
												<p className="text-xs text-[#202224]/60 dark:text-white/55">{introMessageField.helperText}</p>
											)
										) : null}
									</div>

									{/* Show Quick Options */}
									<div className="flex items-center justify-between bg-white dark:bg-[#0A0A0A] border border-gray-200 dark:border-[#2A2A2A] rounded-lg p-4">
										<div className="space-y-0.5">
											<Label htmlFor="showQuickOptions" className="dark:text-white text-[#202224] font-medium">
												Show quick options
											</Label>
											<p className="text-xs text-gray-500 dark:text-white/40">
												Display help link buttons on the intro screen.
											</p>
										</div>
										<button
											id="showQuickOptions"
											role="switch"
											aria-checked={config.showQuickOptions ? "true" : "false"}
											aria-disabled={isQuickOptionsLocked ? "true" : "false"}
											onClick={handleShowQuickOptionsToggle}
											disabled={isQuickOptionsLocked}
											className={`relative inline-flex h-6 w-11 items-center rounded-full transition-all focus:outline-none ${
												config.showQuickOptions ? "bg-[#8280FF]" : "bg-gray-300 dark:bg-[#2A2A2A]"
											} ${isQuickOptionsLocked ? "cursor-not-allowed opacity-70" : ""}`}
										>
											<span
												className={`inline-block h-4 w-4 transform rounded-full bg-white shadow-md transition-transform duration-200 ${config.showQuickOptions ? "translate-x-6" : "translate-x-1"}`}
											/>
										</button>
									</div>

									{/* Quick Option Fields (conditional) */}
									{config.showQuickOptions && (
										<div className="space-y-3 pl-2">
											<div className="grid grid-cols-1 md:grid-cols-2 gap-4">
												<div className="space-y-2">
													<Label htmlFor="introHelpOptionOneText" className="dark:text-white/70 text-black font-medium">
														Option 1 Text
													</Label>
													<Input
														id="introHelpOptionOneText"
														value={config.introHelpOptionOneText || ""}
														{...introHelpOptionOneTextField.inputProps}
														className="bg-white focus:shadow-[0px] dark:bg-[#0A0A0A] border-gray-200 dark:border-[#2A2A2A] h-11"
														placeholder="How Witzo works"
													/>
													{introHelpOptionOneTextField.showHelper ? (
														introHelpOptionOneTextField.isWarning ? (
															<p className="text-xs text-amber-600 dark:text-amber-400">
																{introHelpOptionOneTextField.helperText}
															</p>
														) : (
															<p className="text-xs text-[#202224]/60 dark:text-white/55">
																{introHelpOptionOneTextField.helperText}
															</p>
														)
													) : null}
												</div>
												<div className="space-y-2">
													<Label htmlFor="introHelpOptionOneUrl" className="dark:text-white/70 text-black font-medium">
														Option 1 Link
													</Label>
													<Input
														id="introHelpOptionOneUrl"
														type="text"
														value={config.introHelpOptionOneUrl || ""}
														onChange={(e) => handleUrlConfigChange("introHelpOptionOneUrl", e.target.value)}
														className="bg-white focus:shadow-[0px] dark:bg-[#0A0A0A] border-gray-200 dark:border-[#2A2A2A] h-11"
														placeholder="https://example.com/how-it-works"
													/>
												</div>
											</div>
											<div className="grid grid-cols-1 md:grid-cols-2 gap-4">
												<div className="space-y-2">
													<Label htmlFor="introHelpOptionTwoText" className="dark:text-white/70 text-black font-medium">
														Option 2 Text
													</Label>
													<Input
														id="introHelpOptionTwoText"
														value={config.introHelpOptionTwoText || ""}
														{...introHelpOptionTwoTextField.inputProps}
														className="bg-white focus:shadow-[0px] dark:bg-[#0A0A0A] border-gray-200 dark:border-[#2A2A2A] h-11"
														placeholder="Explore AI features"
													/>
													{introHelpOptionTwoTextField.showHelper ? (
														introHelpOptionTwoTextField.isWarning ? (
															<p className="text-xs text-amber-600 dark:text-amber-400">
																{introHelpOptionTwoTextField.helperText}
															</p>
														) : (
															<p className="text-xs text-[#202224]/60 dark:text-white/55">
																{introHelpOptionTwoTextField.helperText}
															</p>
														)
													) : null}
												</div>
												<div className="space-y-2">
													<Label htmlFor="introHelpOptionTwoUrl" className="dark:text-white/70 text-black font-medium">
														Option 2 Link
													</Label>
													<Input
														id="introHelpOptionTwoUrl"
														type="text"
														value={config.introHelpOptionTwoUrl || ""}
														onChange={(e) => handleUrlConfigChange("introHelpOptionTwoUrl", e.target.value)}
														className="bg-white focus:shadow-[0px] dark:bg-[#0A0A0A] border-gray-200 dark:border-[#2A2A2A] h-11"
														placeholder="https://example.com/features"
													/>
												</div>
											</div>
										</div>
									)}

									{/* Auto-open Widget */}
									<div className="flex items-center justify-between bg-white dark:bg-[#0A0A0A] border border-gray-200 dark:border-[#2A2A2A] rounded-lg p-4">
										<div className="space-y-0.5">
											<Label htmlFor="autoOpen" className="dark:text-white text-[#202224] font-medium">
												Auto-open widget on load
											</Label>
											<p className="text-xs text-gray-500 dark:text-white/40">
												Keep the intro screen visible automatically when the widget opens.
											</p>
										</div>
										<button
											id="autoOpen"
											role="switch"
											aria-checked={config.autoOpen ? "true" : "false"}
											onClick={() => handleConfigChange("autoOpen", !config.autoOpen)}
											className={`relative inline-flex h-6 w-11 items-center rounded-full transition-all focus:outline-none ${config.autoOpen ? "bg-[#8280FF]" : "bg-gray-300 dark:bg-[#2A2A2A]"}`}
										>
											<span
												className={`inline-block h-4 w-4 transform rounded-full bg-white shadow-md transition-transform duration-200 ${config.autoOpen ? "translate-x-6" : "translate-x-1"}`}
											/>
										</button>
									</div>

									{/* Show Intro Screen */}
									<div className="flex items-center justify-between bg-white dark:bg-[#0A0A0A] border border-gray-200 dark:border-[#2A2A2A] rounded-lg p-4">
										<div className="space-y-0.5">
											<Label htmlFor="showIntroScreen" className="dark:text-white text-[#202224] font-medium">
												Show intro screen
											</Label>
											<p className="text-xs text-gray-500 dark:text-white/40">
												When off, widget opens directly to the chat view.
											</p>
										</div>
										<button
											id="showIntroScreen"
											role="switch"
											aria-checked={config.showIntroScreen ? "true" : "false"}
											onClick={handleShowIntroScreenToggle}
											className={`relative inline-flex h-6 w-11 items-center rounded-full transition-all focus:outline-none ${config.showIntroScreen ? "bg-[#8280FF]" : "bg-gray-300 dark:bg-[#2A2A2A]"}`}
										>
											<span
												className={`inline-block h-4 w-4 transform rounded-full bg-white shadow-md transition-transform duration-200 ${config.showIntroScreen ? "translate-x-6" : "translate-x-1"}`}
											/>
										</button>
									</div>
								</div>
							</AccordionContent>
						</AccordionItem>
					</Accordion>

					{/* Navigation Buttons */}
					<div className="pt-6 border-t border-gray-200 dark:border-[#2A2A2A] flex items-center justify-between">
						{mode === "wizard" ? (
							<>
								<Button
									onClick={onBack}
									variant="outline"
									size="lg"
									className="px-8 border-gray-300 dark:border-[#2A2A2A] dark:text-white"
								>
									<ArrowLeft className="mr-2 h-4 w-4" />
									Back
								</Button>
								<Button
									onClick={handleSaveAndNext}
									disabled={isPending}
									size="lg"
									className="bg-[#8280FF] hover:bg-[#706fee] text-white px-10  font-bold transition-all active:scale-[0.98]"
								>
									{isPending ? (
										<>
											<Loader2 className="mr-2 h-4 w-4 animate-spin" />
											Saving...
										</>
									) : (
										<>
											{hasWidget ? "Save & Continue" : "Create & Continue"}
											<ArrowLeft className="ml-2 h-4 w-4 rotate-180" />
										</>
									)}
								</Button>
							</>
						) : (
							<Button
								onClick={handleSave}
								disabled={isPending}
								className="w-full bg-[#8280FF] hover:bg-[#706fee] text-white h-12 font-bold rounded-md transition-all active:scale-[0.98]"
							>
								{isPending ? (
									<>
										<Loader2 className="mr-2 h-4 w-4 animate-spin" />
										Saving Changes...
									</>
								) : (
									<>
										<Save className="mr-2 h-4 w-4" />
										{hasWidget ? "Update Configuration" : "Create Widget"}
									</>
								)}
							</Button>
						)}
					</div>
				</div>

				{/* Live Preview Panel */}
				<div className="lg:sticky lg:top-1 h-[750px] border border-gray-200 dark:border-[#2A2A2A] rounded-2xl overflow-hidden bg-[#F6F7FB] dark:bg-[#050505] min-h-screen transition-all duration-300 group">
					<div className="p-4 w-full bg-white dark:bg-[#121212] border-b border-gray-100 dark:border-[#2A2A2A] flex items-center justify-between">
						<div className="flex w-1/2 justify-start gap-1.5">
							<div className="w-2.5 h-2.5 rounded-full bg-[#FF5F57]" />
							<div className="w-2.5 h-2.5 rounded-full bg-[#FFBD2E]" />
							<div className="w-2.5 h-2.5 rounded-full bg-[#28C840]" />
						</div>
						<div className="flex w-1/2 justify-end gap-2">
							<Eye className="w-4 h-4 text-[#8280FF]" />
							<span className="text-sm font-semibold dark:text-white">Live Preview</span>
						</div>
					</div>

					<div className="w-full h-[calc(90%-57px)] z-50 relative p-2">
						<div ref={previewHostRef} className="w-full h-full relative rounded-xl overflow-hidden" />

						{isPreviewBooting && (
							<div className="absolute inset-0 flex items-center justify-center bg-white/70 dark:bg-black/70 backdrop-blur-sm z-10">
								<div className="flex flex-col items-center gap-3 text-gray-700 dark:text-white/70">
									<Loader2 className="h-8 w-8 animate-spin text-[#8280FF]" />
									<span className="text-sm font-medium">Initializing Preview...</span>
								</div>
							</div>
						)}
					</div>
				</div>
			</div>
		</div>
	);
}
