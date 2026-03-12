export type PlanType = "free" | "basic" | "standard" | "enterprise";

export type SupportTier = "email" | "priority_email" | "priority" | "dedicated";

export interface PlanCapabilities {
	websitePagesLimit: number | null;
	documentLimit: number | null;
	chatHistoryLimit: number | null;
	leadStorageLimit: number | null;
	supportedWebsitesLimit: number | null;
	widgetInstancesLimit: number | null;
	teamMembersLimit: number | null;
	fallbackLeadForm: boolean;
	chatRating: boolean;
	autoFollowUpEmail: boolean;
	crmIntegration: boolean;
	multiLanguageSupport: boolean;
	apiAccess: boolean;
	customAiBehavior: boolean;
	whiteLabel: boolean;
	onboardingAssistance: boolean;
	supportTier: SupportTier;
}
