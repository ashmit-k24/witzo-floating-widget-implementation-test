import type { User } from "@/types/auth";

export type DocumentPlanType = NonNullable<User["plan_type"]>;

export const DOCUMENT_PLAN_LIMITS: Record<DocumentPlanType, number | null> = {
	free: 4,
	basic: 10,
	standard: 50,
	enterprise: null,
};

export function normalizeDocumentPlanType(planType?: string | null): DocumentPlanType {
	if (planType === "basic" || planType === "standard" || planType === "enterprise") {
		return planType;
	}

	return "free";
}

export function getDocumentPlanLimit(planType?: string | null): number | null {
	return DOCUMENT_PLAN_LIMITS[normalizeDocumentPlanType(planType)];
}

export function getDocumentLimitCopy(limit: number | null): string {
	if (limit === null) {
		return "Unlimited documents";
	}

	return `${limit} document${limit === 1 ? "" : "s"} max`;
}
