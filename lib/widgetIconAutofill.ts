import type { WidgetConfig, WidgetFaviconData } from "@/providers/widget";

export const getSharedWidgetIconUrl = (config: WidgetConfig): string =>
	String(config.logoIcon || config.bubbleIcon || "").trim();

export const canAutofillWidgetIcon = (config: WidgetConfig): boolean => !getSharedWidgetIconUrl(config);

export const shouldApplyResolvedFavicon = (
	config: WidgetConfig,
	favicon: WidgetFaviconData | null | undefined,
	hasUserTouchedIcon: boolean,
): favicon is WidgetFaviconData => {
	return Boolean(!hasUserTouchedIcon && favicon?.iconUrl && canAutofillWidgetIcon(config));
};
