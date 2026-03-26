export type PricingPlan = {
	id: string;
	title: string;
	subTitle?: string;
	price: string;
	originalPrice?: string;
	discountBadge?: string;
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
