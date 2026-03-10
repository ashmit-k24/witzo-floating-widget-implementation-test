"use client";

import { CheckIcon, MoveRight, MoveUpRight } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useEffect, useMemo, useState } from "react";
import { toast } from "sonner";

import FadeInUp from "@/components/Animations/FadeInUp";
import AuthModal from "@/components/Molecules/AuthModal/AuthModal";
import PaymentStatusModal from "@/components/Molecules/Payments/PaymentStatusModal";
import { Button } from "@/components/ui/button";
import { IMAGE_URLS } from "@/constants/images.constants";
import { MARKETING_PRICING_PLANS, PRICING_COMPARISON_ROWS, PricingPlanId } from "@/data/content/pricing";
import { useAuth } from "@/providers/AuthProvider";
import {
	fetchBillingPlans,
	fetchCurrentSubscription,
	startSubscriptionCheckout,
	SubscriptionCheckoutStatus,
	SubscriptionCheckoutStatusPayload,
} from "@/providers/subscription";
import { BillingCycle, BillingPlan, CurrentSubscriptionData } from "@/types/subscription";

const formatCurrency = (amount: number): string => `INR ${amount.toLocaleString("en-IN")}`;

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
	creating_subscription: "text-blue-300",
	checkout_opening: "text-blue-300",
	checkout_opened: "text-blue-300",
	verifying_payment: "text-blue-300",
	activation_pending: "text-amber-300",
	completed: "text-emerald-300",
	cancelled: "text-gray-300",
	failed: "text-rose-300",
};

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

export default function PricingPage() {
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
			const price = livePlan ? (billingCycle === "monthly" ? livePlan.monthlyPrice : livePlan.yearlyPrice) : null;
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
				actionLabel: isEnterprise ? "Contact Sales" : isFree ? "Start Free" : "Get Started",
				checkoutAvailable: livePlan ? hasProviderPlanForCycle(livePlan, billingCycle) : false,
			};
		});
	}, [billingCycle, currentPlanName, plansByName]);

	const onSelectPlan = async (plan: BillingPlan) => {
		if (!hasProviderPlanForCycle(plan, billingCycle)) {
			toast.error(`The ${plan.name} plan is not available for ${billingCycle} billing yet.`);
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
			toast.error("Pricing is not available right now. Please try again shortly.");
			return;
		}

		await onSelectPlan(livePlan);
	};

	return (
		<div className="bg-VariantBlack text-white sec-padding !pb-0">
			<section className=" md:border-t border-[#202026]">
				<div className="container">
					<div className="flex flex-col md:flex-row justify-between items-start border-b border-l border-r border-[#202026] p-6 gap-6 pt-[100px] lg:pt-[120px]">
						<div className="max-w-xl">
							<FadeInUp delay={0.3}>
								<h1 className="section-title-h2 text-white leading-tight !font-normal">
									The Best Work Solution, For the Best Price
								</h1>
							</FadeInUp>
						</div>
						<div className="max-w-md">
							<FadeInUp delay={0.5}>
								<p className="text-VariantGray">
									Choose the plan that matches your knowledge base size, conversation volume, and lead capture needs.
									Live pricing stays connected to your active billing setup.
								</p>
							</FadeInUp>
						</div>
					</div>
					{latestPaymentStatus ? (
						<div className="border-x border-b border-[#202026] px-6 py-2">
							<p className={`text-xs font-medium ${STATUS_TEXT_CLASSES[latestPaymentStatus.status]}`}>
								Latest payment: {STATUS_TITLES[latestPaymentStatus.status]} (
								{new Date(latestPaymentStatus.updatedAt).toLocaleTimeString()})
							</p>
						</div>
					) : null}
					{plansError ? (
						<div className="border-x border-b border-[#202026] px-6 py-2">
							<p className="text-sm text-red-300">{plansError}</p>
						</div>
					) : null}
				</div>
			</section>

			<section className="border-b border-[#202026]">
				<div className="container">
					<div className="border-x border-[#202026]">
						<FadeInUp delay={0.7}>
							<div className="flex justify-center items-center gap-4 border-b border-[#202026] p-6">
								<span className={`text-lg ${billingCycle === "monthly" ? "text-white" : "text-gray-500"}`}>
									Monthly
								</span>
								<div
									className="relative w-14 h-7 bg-gray-800 rounded-full cursor-pointer p-1 transition-colors duration-300"
									onClick={() => setBillingCycle(billingCycle === "monthly" ? "yearly" : "monthly")}
								>
									<div
										className={`absolute top-1 left-1 w-5 h-5 rounded-full transition-transform duration-300 ${billingCycle === "yearly" ? "translate-x-7" : "translate-x-0"}`}
										style={{
											background:
												"linear-gradient(242.44deg, rgba(107, 12, 222, 0.8) 7.02%, rgba(247, 73, 69, 0.8) 87.34%)",
										}}
									/>
								</div>
								<div className="flex items-center gap-2">
									<span className={`text-lg ${billingCycle === "yearly" ? "text-white" : "text-gray-500"}`}>
										Yearly
									</span>
									<span className="bg-gray-800 text-gray-400 text-xs px-2 py-1 rounded-full border border-gray-700">
										20% OFF
									</span>
								</div>
							</div>
						</FadeInUp>
						<div className="grid grid-cols-1 md:grid-cols-3">
							{displayPlans.map((plan) => {
								const isBusy = plan.livePlan ? actionPlanId === plan.livePlan.id : false;
								const isDisabled =
									plan.isCurrent || (plan.id === "basic" && (!plan.checkoutAvailable || isBusy)) || loading;
								const isEnterprise = plan.id === "enterprise";

								return (
									<div
										key={plan.id}
										className="relative group p-3 lg:p-8 border-b md:border-b-0 md:border-r last:border-r-0 border-[#202026] flex flex-col h-full transition-all duration-300"
									>
										{plan.isPopular && (
											<div className="absolute top-4 right-4 bg-VariantBlack text-VariantGray text-xs px-3 py-1 rounded-full border border-[#202026]">
												Popular
											</div>
										)}

										<div className="mb-4 lg:mb-8">
											<FadeInUp delay={0.3}>
												<h3 className="text-[#F5F5F5] text-lg mb-6">{plan.title}</h3>
											</FadeInUp>
											<FadeInUp delay={0.5}>
												<div className="flex items-baseline gap-2 mb-2">
													<span
														className={`text-[24px] xl:section-title-h2 ${isEnterprise ? "text-[#AA08FB]" : "text-white"}`}
													>
														{plan.priceLabel}
													</span>
													{plan.durationLabel && <span className="text-[#F5F5F5] text-xl">{plan.durationLabel}</span>}
												</div>
												<p
													className="text-[#D5D5D5] md:w-[80%] xl:w-full text-[14px] lg:text-[16px] mt-4 leading-relaxed"
													dangerouslySetInnerHTML={{ __html: plan.detailSummary }}
												/>
											</FadeInUp>
										</div>

										<div className="">
											<FadeInUp delay={0.7}>
												<div className="mb-7 lg:mb-12">
													<Button
														type="button"
														variant={plan.id === "free" ? "premium" : "premium"}
														size="premium"
														className={`text-base !bg-VariantBlack font-normal  px-8 lg:px-10 ${isDisabled && "!bg-[#202026] !opacity-100 !cursor-not-allowed"}`}
														onClick={() => void handlePlanAction(plan.id)}
														disabled={isDisabled}
													>
														{plan.isCurrent
															? "Current Plan"
															: isBusy
																? "Processing..."
																: plan.id === "basic" && !plan.checkoutAvailable
																	? "Unavailable"
																	: plan.actionLabel}
														<MoveUpRight size={18} />
													</Button>
												</div>
											</FadeInUp>

											<div className="relative flex items-center justify-center mb-8">
												<div className="absolute inset-0 flex items-center">
													<div className="w-full border-t border-[#202026]"></div>
												</div>
												<span className="relative px-4 bg-VariantBlack text-[14px] text-[#D5D5D5]">
													{plan.includedLabel ??
														(plan.id === "free"
															? "Included"
															: plan.id === "basic"
																? "Everything in Free +"
																: "Everything in Basic +")}
												</span>
											</div>

											<ul className="space-y-2 lg:space-y-4">
												{plan.detailHighlights.map((feature, i) => (
													<FadeInUp key={i} delay={0.9}>
														<li className="flex gap-2 lg:gap-3 items-start text-[#D5D5D5]">
															<CheckIcon size={18} className="mt-1 flex-shrink-0 text-white" />
															<span className="text-[14px] lg:text-[15px]">{feature}</span>
														</li>
													</FadeInUp>
												))}
											</ul>
										</div>
									</div>
								);
							})}
						</div>
					</div>
				</div>
			</section>

			<section className="border-b border-[#202026]">
				<div className="container">
					<div className="border-x border-[#202026] px-6 py-16 md:px-10">
						<div className="mb-8 max-w-3xl">
							<p className="mb-3 text-sm uppercase text-[#FFA664]">Comparison Table</p>
							<h2 className="section-title-h2 text-white">Compare plan limits and capabilities at a glance</h2>
						</div>
						<div className="overflow-x-auto rounded-2xl border border-[#202026] bg-[#08070E]">
							<table className="min-w-full divide-y divide-[#202026]">
								<thead>
									<tr className="text-left text-sm text-white">
										<th className="px-5 py-4 font-medium">Feature</th>
										<th className="px-5 py-4 font-medium">Free</th>
										<th className="px-5 py-4 font-medium">Basic</th>
										<th className="px-5 py-4 font-medium">Enterprise</th>
									</tr>
								</thead>
								<tbody className="divide-y divide-[#202026] text-sm text-VariantGray">
									{PRICING_COMPARISON_ROWS.map((row) => (
										<tr key={row.feature}>
											<td className="px-5 py-4 font-medium text-white">{row.feature}</td>
											<td className="px-5 py-4">{row.free}</td>
											<td className="px-5 py-4">{row.basic}</td>
											<td className="px-5 py-4">{row.enterprise}</td>
										</tr>
									))}
								</tbody>
							</table>
						</div>
					</div>
				</div>
			</section>

			<section className="border-t border-[#202026]">
				<div className="container">
					<div className="p-8 px-6 lg:px-10 border-l border-b border-r border-[#202026] bg-gradient-to-r from-transparent via-gray-900/50 to-transparent flex flex-col lg:flex-row justify-between items-center gap-8">
						<div className="flex flex-col lg:flex-row items-center justify-self-auto gap-4 relative">
							<FadeInUp delay={0.3}>
								<h3 className="section-title-h2 text-white !font-normal">
									You Don&apos;t Just Get <br /> a Platform. You Get a Crew.
								</h3>
								<p className="text-VariantGray mt-2 w-full lg:w-[60%]">
									Get guidance, onboarding support, and ongoing improvements as you scale your AI chatbot deployment.
								</p>
							</FadeInUp>

							<FadeInUp delay={0.5}>
								<div className="">
									<Image src={IMAGE_URLS.GROUP_IMAGE} alt="" height={55} width={200} className="h-auto w-auto" />
								</div>
							</FadeInUp>
						</div>
						<FadeInUp delay={0.7}>
							<Button
								variant="premium"
								size="premium"
								className="font-normal text-base"
								onClick={() => router.push("/contact-us")}
							>
								Chat with our Experts <MoveRight size={18} />
							</Button>
						</FadeInUp>
					</div>
				</div>
			</section>

			<section className="">
				<div className="container">
					<div className="border-x h-[100px] lg:h-[160px] border-[#202026]"></div>
				</div>
			</section>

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
}
