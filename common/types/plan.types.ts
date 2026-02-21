export type PlanType = "free" | "basic" | "enterprise";

export type SupportTier = "email" | "priority_email" | "dedicated";

export interface PlanCapabilities {
	websitePagesLimit: number | null;
	documentLimit: number | null;
	chatHistoryLimit: number | null;
	leadStorageLimit: number | null;
	fallbackLeadForm: boolean;
	chatRating: boolean;
	autoFollowUpEmail: boolean;
	crmIntegration: boolean;
	whiteLabel: boolean;
	supportTier: SupportTier;
}
