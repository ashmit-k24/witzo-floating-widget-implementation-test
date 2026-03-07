export type PricingPlan = {
	id: string;
	title: string;
	price: string;
	duration: string;
	description?: string;
	cta: string;
	isPopular?: boolean;
	features: string[];
	includedLabel?: string;
	href?: string;
};

export type PricingCardProps = {
	plan: PricingPlan;
};
