"use client";

import React, { useEffect, useMemo, useState } from "react";
import { motion } from "framer-motion";
import {
	CheckCircle2,
	XCircle,
	ArrowRight,
	Layout,
	Globe,
	TrendingUp,
	ShieldCheck,
	Database,
	Zap,
	MoveUpRight,
	Check,
	X,
} from "lucide-react";
import { useRouter } from "next/navigation";
import { toast } from "sonner";

import AuthModal from "@/components/Molecules/AuthModal/AuthModal";
import PaymentStatusModal from "@/components/Molecules/Payments/PaymentStatusModal";
import { Button } from "@/components/ui/button";
import { MARKETING_PRICING_PLANS, PricingPlanId } from "@/data/content/pricing";
import { getHardcodedPlanPrice } from "@/lib/pricingDisplay";
import { useAuth } from "@/providers/AuthProvider";
import {
	fetchBillingPlans,
	fetchCurrentSubscription,
	startSubscriptionCheckout,
	SubscriptionCheckoutStatus,
	SubscriptionCheckoutStatusPayload,
} from "@/providers/subscription";
import { BillingCycle, BillingPlan, CurrentSubscriptionData } from "@/types/subscription";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";

const formatCurrency = (amount: number): string => `$${amount.toLocaleString("en-US")}`;

type PaymentUiState = {
	open: boolean;
	status: SubscriptionCheckoutStatus;
	title: string;
	message: string;
};

type LatestPaymentStatus = {
	status: SubscriptionCheckoutStatus;
	message: string;
	updatedAt: string;
};

const STATUS_TITLES: Record<SubscriptionCheckoutStatus, string> = {
	creating_subscription: "Preparing Checkout",
	checkout_opening: "Opening Checkout",
	checkout_opened: "Awaiting Payment",
	verifying_payment: "Verifying Payment",
	activation_pending: "Activating Subscription",
	completed: "Payment Successful",
	cancelled: "Payment Cancelled",
	failed: "Payment Failed",
};

const INITIAL_PAYMENT_UI_STATE: PaymentUiState = {
	open: false,
	status: "creating_subscription",
	title: STATUS_TITLES.creating_subscription,
	message: "Preparing your subscription...",
};

const FINAL_PAYMENT_STATES: SubscriptionCheckoutStatus[] = ["completed", "cancelled", "failed"];

const STATUS_TEXT_CLASSES: Record<SubscriptionCheckoutStatus, string> = {
	creating_subscription: "text-blue-600",
	checkout_opening: "text-blue-600",
	checkout_opened: "text-blue-600",
	verifying_payment: "text-blue-600",
	activation_pending: "text-amber-600",
	completed: "text-emerald-600",
	cancelled: "text-gray-600",
	failed: "text-rose-600",
};
const CONTACT_TEAM_MESSAGE = "Please contact the team to activate this plan.";

function mapEventToUi(payload: SubscriptionCheckoutStatusPayload): PaymentUiState {
	return {
		open: true,
		status: payload.status,
		title: STATUS_TITLES[payload.status],
		message: payload.message,
	};
}

function hasProviderPlanForCycle(plan: BillingPlan, billingCycle: BillingCycle): boolean {
	const providerPlanId = billingCycle === "monthly" ? plan.razorpayMonthlyPlanId : plan.razorpayYearlyPlanId;
	return typeof providerPlanId === "string" && providerPlanId.trim().length > 0;
}

const fadeInUp = {
	initial: { opacity: 0, y: 10 },
	whileInView: { opacity: 1, y: 0 },
	viewport: { once: true },
	transition: { duration: 0.4 },
};

const COMPARISON_DATA = [
	{ feature: "Website Pages", free: "15", basic: "30", standard: "100", enterprise: "Unlimited" },
	{ feature: "Document Uploads", free: "4", basic: "10", standard: "50", enterprise: "Unlimited" },
	{ feature: "AI Conversations", free: "100", basic: "1,000 / month", standard: "5,000 / month", enterprise: "Custom" },
	{ feature: "Conversation Reset", free: "—", basic: "Monthly", standard: "Monthly", enterprise: "Custom" },
	{ feature: "Chat History", free: "3", basic: "10", standard: "Full", enterprise: "Unlimited" },
	{ feature: "Lead Storage", free: "3", basic: "10", standard: "Unlimited", enterprise: "Unlimited" },
	{ feature: "Widget Customization", free: "Basic", basic: "Standard", standard: "Advanced", enterprise: "Advanced" },
	{ feature: "Witzo Branding", free: "✔", basic: "✔", standard: "✔", enterprise: "✖" },
	{ feature: "Fallback Lead Form", free: "✖", basic: "✔", standard: "✔", enterprise: "✔" },
	{ feature: "Visitor Chat Rating", free: "✖", basic: "✔", standard: "✔", enterprise: "✔" },
	{ feature: "Auto Follow-up Email", free: "✖", basic: "✔", standard: "✔", enterprise: "✔" },
	{ feature: "Conversation Summaries", free: "✔", basic: "✔", standard: "✔", enterprise: "✔" },
	{ feature: "Analytics Dashboard", free: "Basic", basic: "Standard", standard: "Advanced", enterprise: "Advanced" },
	{ feature: "CRM Integrations", free: "✖", basic: "✖", standard: "✔", enterprise: "✔" },
	{ feature: "HubSpot Integration", free: "✖", basic: "✖", standard: "✔", enterprise: "✔" },
	{ feature: "Zoho CRM Integration", free: "✖", basic: "✖", standard: "✔", enterprise: "✔" },
	{ feature: "Salesforce Integration", free: "✖", basic: "✖", standard: "✔", enterprise: "✔" },
	{ feature: "SAP ERP Integration", free: "✖", basic: "✖", standard: "✔", enterprise: "✔" },
	{ feature: "Webhook Integrations", free: "✖", basic: "✖", standard: "✔", enterprise: "✔" },
	{ feature: "API Access", free: "✖", basic: "✖", standard: "✖", enterprise: "✔" },
	{ feature: "White-Label", free: "✖", basic: "✖", standard: "✖", enterprise: "✔" },
	{ feature: "Custom AI Behavior", free: "✖", basic: "✖", standard: "✖", enterprise: "✔" },
	{ feature: "Multi-language Support", free: "✖", basic: "✖", standard: "✔", enterprise: "✔" },
	{ feature: "Team Members", free: "1", basic: "2", standard: "5", enterprise: "Unlimited" },
	{ feature: "Supported Websites", free: "1", basic: "1", standard: "3", enterprise: "Unlimited" },
	{ feature: "Widget Instances", free: "1", basic: "1", standard: "3", enterprise: "Unlimited" },
	{ feature: "Support", free: "Email", basic: "Priority Email", standard: "Priority", enterprise: "Dedicated" },
	{ feature: "Onboarding Assistance", free: "✖", basic: "✖", standard: "✔", enterprise: "✔" },
];

const ADD_ONS = [
	{ name: "1,000 Extra Conversations", price: "$500" },
	{ name: "5,000 Extra Conversations", price: "$2,000" },
	{ name: "Extra Website", price: "$500 / month" },
	{ name: "Extra Widget", price: "$300 / month" },
];

const FAQS = [
	{
		q: "What counts as a conversation?",
		a: "A conversation is recorded when a visitor sends a message and the AI generates a response using your trained knowledge.",
	},
	{
		q: "When do conversation limits reset?",
		a: "Conversation limits reset every month for paid plans.",
	},
	{
		q: "What happens when the limit is reached?",
		a: "The widget can show the fallback lead form so visitors can submit their contact details.",
	},
	{
		q: "Can I upgrade my plan later?",
		a: "Yes. You can upgrade your subscription anytime from the dashboard.",
	},
];

const PlanComparison = () => {
	const { user } = useAuth();
	const router = useRouter();
	const [plans, setPlans] = useState<BillingPlan[]>([]);
	const [currentSubscription, setCurrentSubscription] = useState<CurrentSubscriptionData | null>(null);
	const [billingCycle, setBillingCycle] = useState<BillingCycle>("monthly");
	const [loading, setLoading] = useState(true);
	const [plansError, setPlansError] = useState<string | null>(null);
	const [actionPlanId, setActionPlanId] = useState<number | null>(null);
	const [paymentUi, setPaymentUi] = useState<PaymentUiState>(INITIAL_PAYMENT_UI_STATE);
	const [latestPaymentStatus, setLatestPaymentStatus] = useState<LatestPaymentStatus | null>(null);
	const [isAuthModalOpen, setIsAuthModalOpen] = useState(false);

	useEffect(() => {
		const load = async () => {
			try {
				const fetchedPlans = await fetchBillingPlans();
				setPlansError(null);
				setPlans(fetchedPlans.filter((plan) => plan.isActive));
				if (user) {
					const current = await fetchCurrentSubscription();
					setCurrentSubscription(current);
				}
			} catch (error) {
				setPlansError(error instanceof Error ? error.message : "Failed to load pricing.");
			} finally {
				setLoading(false);
			}
		};
		void load();
	}, [user]);

	const plansByName = useMemo(() => {
		return new Map(plans.map((plan) => [plan.name, plan] as const));
	}, [plans]);

	const currentPlanName = currentSubscription?.currentPlan?.name ?? user?.plan_type ?? "free";

	const displayPlans = useMemo(() => {
		return MARKETING_PRICING_PLANS.map((marketingPlan) => {
			const livePlan = plansByName.get(marketingPlan.id);
			const resolvedPrice = livePlan
				? billingCycle === "monthly"
					? livePlan.monthlyPrice
					: livePlan.yearlyPrice
				: null;
			const price = getHardcodedPlanPrice(livePlan?.name ?? marketingPlan.id, billingCycle, resolvedPrice);
			const isFree = marketingPlan.id === "free";
			const isEnterprise = marketingPlan.id === "enterprise";

			return {
				...marketingPlan,
				livePlan,
				isCurrent: currentPlanName === marketingPlan.id,
				priceLabel: isFree
					? "Free"
					: isEnterprise
						? "Custom"
						: price !== null
							? formatCurrency(price)
							: "Pricing unavailable",
				durationLabel:
					!isFree && !isEnterprise && price !== null ? `/${billingCycle === "monthly" ? "month" : "year"}` : "",
				actionLabel: isEnterprise ? "Contact Sales" : isFree ? "Start Free" : "Pay Now",
				checkoutAvailable: livePlan ? hasProviderPlanForCycle(livePlan, billingCycle) : false,
			};
		});
	}, [billingCycle, currentPlanName, plansByName]);

	const onSelectPlan = async (plan: BillingPlan) => {
		if (!hasProviderPlanForCycle(plan, billingCycle)) {
			toast.info(CONTACT_TEAM_MESSAGE);
			return;
		}
		if (!user) {
			setIsAuthModalOpen(true);
			return;
		}

		try {
			setActionPlanId(plan.id);
			setPaymentUi({
				open: true,
				status: "creating_subscription",
				title: STATUS_TITLES.creating_subscription,
				message: "Preparing your subscription...",
			});

			const verified = await startSubscriptionCheckout({
				planId: plan.id,
				billingCycle,
				user,
				cancelCurrent: true,
				onStatusChange: (payload) => {
					setPaymentUi(mapEventToUi(payload));
					setLatestPaymentStatus({
						status: payload.status,
						message: payload.message,
						updatedAt: new Date().toISOString(),
					});
				},
			});

			toast.success(`Subscription activated: ${verified.subscription.planName}`);

			const refreshed = await fetchCurrentSubscription();
			setCurrentSubscription(refreshed);
		} catch (error) {
			const fallbackMessage = error instanceof Error ? error.message : "Failed to complete checkout.";
			const lowered = fallbackMessage.toLowerCase();
			const mappedStatus: SubscriptionCheckoutStatus = lowered.includes("cancel") ? "cancelled" : "failed";
			if (!FINAL_PAYMENT_STATES.includes(paymentUi.status)) {
				setPaymentUi({
					open: true,
					status: mappedStatus,
					title: STATUS_TITLES[mappedStatus],
					message: fallbackMessage,
				});
			}
			setLatestPaymentStatus({
				status: mappedStatus,
				message: fallbackMessage,
				updatedAt: new Date().toISOString(),
			});
			toast.error(fallbackMessage);
		} finally {
			setActionPlanId(null);
		}
	};

	const handlePlanAction = async (planId: PricingPlanId) => {
		const livePlan = plansByName.get(planId);

		if (planId === "enterprise") {
			router.push("/contact-us");
			return;
		}

		if (planId === "free") {
			if (!user) {
				setIsAuthModalOpen(true);
				return;
			}

			toast.info("Your account already includes free access. Upgrade when you are ready.");
			return;
		}

		if (!livePlan) {
			toast.info(CONTACT_TEAM_MESSAGE);
			return;
		}

		if (!hasProviderPlanForCycle(livePlan, billingCycle)) {
			toast.info(CONTACT_TEAM_MESSAGE);
			return;
		}

		await onSelectPlan(livePlan);
	};

	return (
		<div className="help-content-rendered max-w-[1100px] mx-auto pb-32 text-left overflow-hidden">
			{/* Page Hero */}
			<motion.div {...fadeInUp} className="border-b border-gray-200/90 md:pb-6 mb-8">
				<h1 className="section-title-h1 mb-3">Plan Comparison</h1>
				<p className="text-gray-600 text-lg leading-relaxed !mb-0">
					Compare plan limits and capabilities at a glance to choose the right setup for your business.
				</p>
				{latestPaymentStatus ? (
					<p className={`mt-5 text-xs font-semibold ${STATUS_TEXT_CLASSES[latestPaymentStatus.status]}`}>
						Latest payment: {STATUS_TITLES[latestPaymentStatus.status]} (
						{new Date(latestPaymentStatus.updatedAt).toLocaleTimeString()})
					</p>
				) : null}
				{plansError ? <p className="mt-4 text-sm text-red-600 font-medium">{plansError}</p> : null}
			</motion.div>

			{/* Billing Toggle */}
			<motion.div {...fadeInUp} className="flex justify-center mb-12">
				<div className="rounded-2xl border border-gray-200/90 bg-gray-50 p-2">
					<div className="inline-flex items-center gap-2">
						<button
							type="button"
							onClick={() => setBillingCycle("monthly")}
							className={`rounded-xl px-6 py-2.5 text-sm font-bold cursor-pointer transition-all ${
								billingCycle === "monthly"
									? "bg-white text-black shadow-sm border border-gray-200/50"
									: "text-gray-500 hover:text-black"
							}`}
						>
							Monthly
						</button>
						<button
							type="button"
							onClick={() => setBillingCycle("yearly")}
							className={`rounded-xl px-6 py-2.5 text-sm font-bold cursor-pointer transition-all ${
								billingCycle === "yearly"
									? "bg-white text-black shadow-sm border border-gray-200/50"
									: "text-gray-500 hover:text-black"
							}`}
						>
							Yearly
						</button>
					</div>
				</div>
			</motion.div>

			{/* Pricing Cards Section */}
			<motion.section {...fadeInUp} className="section-space">
				<div className="grid grid-cols-1 md:grid-cols-3 gap-6">
					{displayPlans.map((plan) => {
						const isBusy = plan.livePlan ? actionPlanId === plan.livePlan.id : false;
						const isDisabled = plan.isCurrent || isBusy || loading;

						return (
							<div
								key={plan.id}
								className={`flex flex-col p-8 bg-white border border-gray-200/90 rounded-2xl hover:shadow-md transition-all relative overflow-hidden group ${plan.isPopular ? "ring-2 ring-black/5" : ""}`}
							>
								{plan.isPopular && (
									<div className="absolute top-0 right-0 bg-black text-white px-4 py-1.5 text-[10px] font-bold uppercase tracking-widest rounded-bl-xl">
										Most Popular
									</div>
								)}
								<h2 className="text-2xl font-bold text-black">{plan.title}</h2>
								<p className="mt-2 text-sm font-medium text-gray-500">{plan.detailSummary}</p>

								<div className="mt-8 flex items-baseline gap-2">
									<span className={`text-4xl font-bold ${plan.id === "enterprise" ? "text-purple-600" : "text-black"}`}>
										{plan.priceLabel}
									</span>
									{plan.durationLabel ? (
										<span className="text-base font-bold text-gray-400">{plan.durationLabel}</span>
									) : null}
								</div>

								{plan.isCurrent ? (
									<div className="mt-4 inline-flex items-center gap-2 px-3 py-1 bg-emerald-50 border border-emerald-100 rounded-full">
										<div className="w-1.5 h-1.5 rounded-full bg-emerald-500" />
										<span className="text-[10px] font-bold text-emerald-700 uppercase tracking-wider">
											Current Plan
										</span>
									</div>
								) : (
									<div className="mt-4 h-6" />
								)}

								<ul className="mt-8 space-y-3.5 flex-grow">
									{plan.detailHighlights.map((feature) => (
										<li key={feature} className="flex items-start gap-4">
											<div className="w-1.5 h-1.5 rounded-full bg-black shrink-0 mt-[7px]" />
											<span className="text-sm font-medium text-gray-700 leading-tight">{feature}</span>
										</li>
									))}
								</ul>

								<div className="mt-10">
									<Button
										type="button"
										variant="premium"
										size="premium"
										className={`w-full justify-between px-6 text-sm font-bold cursor-pointer uppercase tracking-wider ${isDisabled ? "!opacity-100 !cursor-not-allowed !pointer-events-auto hover:!bg-[#272626]" : ""}`}
										onClick={() => void handlePlanAction(plan.id)}
										disabled={isDisabled}
									>
										{plan.isCurrent ? "Current Plan" : isBusy ? "Processing..." : plan.actionLabel}
										<MoveUpRight size={18} />
									</Button>
								</div>
							</div>
						);
					})}
				</div>
			</motion.section>

			{/* Comparison Table Section */}
			<motion.section {...fadeInUp} className="section-space pt-12 border-t border-gray-100">
				<div className="mb-8">
					<h2 className="text-2xl font-bold text-black mb-2">Full Feature Comparison</h2>
					<p className="text-sm font-medium text-gray-500">Compare plan limits and capabilities at a glance</p>
				</div>
				<div className="rounded-2xl border border-gray-200/90 overflow-hidden bg-white shadow-sm hover:shadow-md transition-shadow duration-300">
					<Table>
						<TableHeader>
							<TableRow className="bg-gray-50/80 hover:bg-gray-50/80 border-b border-gray-200/90">
								<TableHead className="font-bold text-black py-5 pl-8">Feature</TableHead>
								<TableHead className="font-bold text-black py-5">Free</TableHead>
								<TableHead className="font-bold text-black py-5">Basic</TableHead>
								<TableHead className="font-bold text-black py-5">Standard</TableHead>
								<TableHead className="font-bold text-black py-5">Enterprise</TableHead>
							</TableRow>
						</TableHeader>
						<TableBody>
							{COMPARISON_DATA.map((row, index) => (
								<TableRow
									key={row.feature}
									className={`border-b border-gray-100 last:border-0 hover:bg-gray-50/30 transition-colors ${index % 2 === 0 ? "bg-white" : "bg-gray-50/10"}`}
								>
									<TableCell className="font-bold text-black py-5 pl-8 text-sm">{row.feature}</TableCell>
									<TableCell className="text-sm font-medium text-gray-700 py-5">{renderTableValue(row.free)}</TableCell>
									<TableCell className="text-sm font-medium text-gray-700 py-5">
										{renderTableValue(row.basic)}
									</TableCell>
									<TableCell className="text-sm font-medium text-gray-700 py-5">
										{renderTableValue(row.standard)}
									</TableCell>
									<TableCell className="text-sm font-bold text-black py-5">
										{renderTableValue(row.enterprise)}
									</TableCell>
								</TableRow>
							))}
						</TableBody>
					</Table>
				</div>
			</motion.section>

			{/* Add-Ons Section */}
			<motion.section {...fadeInUp} className="section-space pt-12 border-t border-gray-100">
				<div className="mb-8">
					<h2 className="text-2xl font-bold text-black mb-2">Add-Ons (On Request)</h2>
					<p className="text-sm font-medium text-gray-500">
						Enhance your plan with flexible add-ons tailored to your needs
					</p>
				</div>
				<div className="max-w-2xl rounded-2xl border border-gray-200/90 overflow-hidden bg-white shadow-sm">
					<Table>
						<TableHeader>
							<TableRow className="bg-gray-50/80 hover:bg-gray-50/80 border-b border-gray-200/90">
								<TableHead className="font-bold text-black py-5 pl-8">Add-On</TableHead>
								<TableHead className="font-bold text-black py-5">Price</TableHead>
							</TableRow>
						</TableHeader>
						<TableBody>
							{ADD_ONS.map((addon, index) => (
								<TableRow
									key={addon.name}
									className={`border-b border-gray-100 last:border-0 hover:bg-gray-50/30 transition-colors ${index % 2 === 0 ? "bg-white" : "bg-gray-50/10"}`}
								>
									<TableCell className="font-bold text-black py-5 pl-8 text-sm">{addon.name}</TableCell>
									<TableCell className="text-sm font-bold text-emerald-600 py-5">{addon.price}</TableCell>
								</TableRow>
							))}
						</TableBody>
					</Table>
				</div>
			</motion.section>

			{/* FAQ Section */}
			<motion.section {...fadeInUp} className="section-space pt-12 border-t border-gray-100">
				<div className="mb-8">
					<h2 className="text-2xl font-bold text-black mb-2">FAQ for Pricing</h2>
					<p className="text-sm font-medium text-gray-500">Common questions about Witzo billing and limits</p>
				</div>
				<div className="grid md:grid-cols-2 gap-8">
					{FAQS.map((faq, i) => (
						<div key={i} className="space-y-3">
							<h4 className="text-base font-bold text-black flex gap-2">
								<span className="text-gray-400">Q:</span> {faq.q}
							</h4>
							<p className="text-sm text-gray-600 leading-relaxed pl-6">{faq.a}</p>
						</div>
					))}
				</div>
			</motion.section>

			{/* Related Articles */}
			<motion.section {...fadeInUp} className="border-t border-gray-200/90 pt-12">
				<h3 className="text-lg font-bold text-black">Related Articles</h3>
				<div className="grid md:grid-cols-3 gap-6 mt-6">
					{[
						{ title: "Upgrading Your Plan", slug: "upgrade-plan", icon: <TrendingUp size={18} /> },
						{ title: "Usage Limits & Quotas", slug: "usage-limits", icon: <ShieldCheck size={18} /> },
						{ title: "CRM Integrations", slug: "crm-integration", icon: <Layout size={18} /> },
					].map((article, i) => (
						<div
							key={i}
							className="p-6 border border-gray-200/90 rounded-2xl hover:shadow-sm transition-all cursor-pointer group min-h-30 bg-white"
						>
							<h4 className="text-base text-gray-900 mb-4 group-hover:text-black font-medium transition-colors">
								{article.title}
							</h4>
							<div className="flex items-center gap-1 text-[10px] font-bold text-gray-500 uppercase tracking-widest group-hover:text-gray-900 transition-colors">
								View Guide <ArrowRight size={12} className="ml-1 transition-transform group-hover:translate-x-1" />
							</div>
						</div>
					))}
				</div>
			</motion.section>

			<AuthModal isOpen={isAuthModalOpen} onClose={() => setIsAuthModalOpen(false)} mode="signup" />

			<PaymentStatusModal
				open={paymentUi.open}
				status={paymentUi.status}
				title={paymentUi.title}
				message={paymentUi.message}
				onClose={() =>
					setPaymentUi((prev) => ({
						...prev,
						open: false,
					}))
				}
			/>
		</div>
	);
};

const renderTableValue = (val: string) => {
	if (val === "✔") return <Check size={18} className="text-emerald-600" />;
	if (val === "✖") return <X size={18} className="text-red-500" />;
	if (val === "Yes") return <CheckCircle2 size={18} className="text-black" />;
	if (val === "No") return <XCircle size={18} className="text-gray-300" />;
	return val;
};

export default PlanComparison;
