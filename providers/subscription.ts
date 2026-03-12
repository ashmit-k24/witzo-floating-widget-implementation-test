"use client";

import { frontendAxios } from "@/config/axios";
import { User } from "@/types/auth";
import { BillingCycle, BillingPlan, CurrentSubscriptionData } from "@/types/subscription";

declare global {
	interface Window {
		Razorpay?: new (options: Record<string, unknown>) => {
			open: () => void;
			on: (event: string, handler: (response: Record<string, unknown>) => void) => void;
		};
	}
}

type ApiEnvelope<T> = {
	success?: boolean;
	message?: string;
	data?: T;
};

type CreateSubscriptionResponse = {
	currentPlan: BillingPlan;
	subscription: {
		id: string;
		planId: number;
		planName: string;
		planDescription: string | null;
		billingCycle: BillingCycle;
		razorpaySubscriptionId: string;
		status: string;
		startDate: string | null;
		endDate: string | null;
		nextBillingDate: string | null;
		autoRenew: boolean;
		cancelAtCycleEnd: boolean;
		createdAt: string;
		updatedAt: string;
	};
	checkout: {
		keyId: string;
		subscriptionId: string;
		billingCycle: BillingCycle;
		amount: number;
		currency: string;
		planName: string;
		description: string;
	};
};

type VerifyPaymentResponse = {
	subscription: {
		id: string;
		planId: number;
		planName: string;
		planDescription: string | null;
		billingCycle: BillingCycle;
		razorpaySubscriptionId: string;
		status: string;
		startDate: string | null;
		endDate: string | null;
		nextBillingDate: string | null;
		autoRenew: boolean;
		cancelAtCycleEnd: boolean;
		createdAt: string;
		updatedAt: string;
	};
	payment: {
		id: string;
		razorpayPaymentId: string;
		amount: number;
		currency: string;
		status: string;
		createdAt: string;
	};
};

type RazorpaySuccessPayload = {
	razorpay_subscription_id: string;
	razorpay_order_id?: string;
	razorpay_payment_id: string;
	razorpay_signature: string;
};

export type SubscriptionCheckoutStatus =
	| "creating_subscription"
	| "checkout_opening"
	| "checkout_opened"
	| "verifying_payment"
	| "activation_pending"
	| "completed"
	| "cancelled"
	| "failed";

export type SubscriptionCheckoutStatusPayload = {
	status: SubscriptionCheckoutStatus;
	message: string;
};

let razorpayLoader: Promise<void> | null = null;
const PAYMENT_NOT_CHANGED_MESSAGE = "Payment failed or was cancelled. Your plan has not been changed.";
const ACTIVATION_PENDING_HINT = "activation is in progress";

function extractData<T>(response: { status: number; data: ApiEnvelope<T> }): T {
	if (response.status >= 400) {
		const fallbackMessage = response.status === 429 ? "Request failed" : (response.data?.message ?? "Request failed");
		throw new Error(fallbackMessage);
	}
	if (!response.data?.data) {
		throw new Error(response.data?.message ?? "Invalid response payload");
	}
	return response.data.data;
}

export async function fetchBillingPlans(): Promise<BillingPlan[]> {
	const response = await frontendAxios.get<ApiEnvelope<BillingPlan[]>>("/auth/plans", {
		params: {
			_t: Date.now(),
		},
		headers: {
			"Cache-Control": "no-cache",
			Pragma: "no-cache",
		},
	});
	return extractData(response);
}

export async function fetchCurrentSubscription(): Promise<CurrentSubscriptionData> {
	const response = await frontendAxios.get<ApiEnvelope<CurrentSubscriptionData>>("/auth/subscription/current");
	return extractData(response);
}

export async function createUserSubscription(payload: {
	planId: number;
	billingCycle: BillingCycle;
	cancelCurrent?: boolean;
}): Promise<CreateSubscriptionResponse> {
	const response = await frontendAxios.post<ApiEnvelope<CreateSubscriptionResponse>>(
		"/auth/subscription/create",
		payload,
	);
	return extractData(response);
}

export async function verifyUserPayment(payload: RazorpaySuccessPayload): Promise<VerifyPaymentResponse> {
	const response = await frontendAxios.post<ApiEnvelope<VerifyPaymentResponse>>("/auth/payment/verify", payload);
	return extractData(response);
}

function toPaymentErrorMessage(error: unknown): string {
	if (!(error instanceof Error)) {
		return PAYMENT_NOT_CHANGED_MESSAGE;
	}
	const message = error.message.trim();
	if (!message) {
		return PAYMENT_NOT_CHANGED_MESSAGE;
	}
	const normalized = message.toLowerCase();
	if (
		normalized.includes("cancelled") ||
		normalized.includes("canceled") ||
		normalized.includes("failed") ||
		normalized.includes("blocked") ||
		normalized.includes("popup") ||
		normalized.includes("signature") ||
		normalized.includes("verification")
	) {
		return PAYMENT_NOT_CHANGED_MESSAGE;
	}
	return message;
}

const sleep = (ms: number): Promise<void> =>
	new Promise((resolve) => {
		setTimeout(resolve, ms);
	});

async function waitForSubscriptionActivation(razorpaySubscriptionId: string): Promise<CurrentSubscriptionData | null> {
	for (let attempt = 1; attempt <= 8; attempt++) {
		await sleep(1500);
		try {
			const current = await fetchCurrentSubscription();
			if (
				current.subscription?.razorpaySubscriptionId === razorpaySubscriptionId &&
				current.subscription.status === "active"
			) {
				return current;
			}
		} catch {
			// Retry until timeout.
		}
	}
	return null;
}

export async function cancelUserSubscription(cancelAtCycleEnd: boolean): Promise<CurrentSubscriptionData> {
	const response = await frontendAxios.post<ApiEnvelope<CurrentSubscriptionData>>("/auth/subscription/cancel", {
		cancelAtCycleEnd,
	});
	return extractData(response);
}

export async function ensureRazorpayScriptLoaded(): Promise<void> {
	if (typeof window === "undefined") {
		throw new Error("Razorpay checkout can only run in the browser.");
	}
	if (window.Razorpay) {
		return;
	}
	if (razorpayLoader) {
		return razorpayLoader;
	}

	razorpayLoader = new Promise<void>((resolve, reject) => {
		const existingScript = document.querySelector("script[data-razorpay-checkout='true']") as HTMLScriptElement | null;

		if (existingScript) {
			existingScript.addEventListener("load", () => resolve());
			existingScript.addEventListener("error", () => reject(new Error("Failed to load Razorpay checkout script.")));
			return;
		}

		const script = document.createElement("script");
		script.src = "https://checkout.razorpay.com/v1/checkout.js";
		script.async = true;
		script.dataset.razorpayCheckout = "true";
		script.onload = () => resolve();
		script.onerror = () => reject(new Error("Failed to load Razorpay checkout script."));
		document.body.appendChild(script);
	});

	return razorpayLoader;
}

export async function startSubscriptionCheckout(input: {
	planId: number;
	billingCycle: BillingCycle;
	user: User;
	cancelCurrent?: boolean;
	onStatusChange?: (payload: SubscriptionCheckoutStatusPayload) => void;
}): Promise<VerifyPaymentResponse> {
	input.onStatusChange?.({
		status: "creating_subscription",
		message: "Preparing your subscription...",
	});

	const created = await createUserSubscription({
		planId: input.planId,
		billingCycle: input.billingCycle,
		cancelCurrent: input.cancelCurrent,
	});

	await ensureRazorpayScriptLoaded();

	if (!window.Razorpay) {
		throw new Error("Razorpay checkout is not available.");
	}
	const RazorpayCheckout = window.Razorpay;

	return new Promise<VerifyPaymentResponse>((resolve, reject) => {
		let settled = false;
		const rejectOnce = (error: unknown, status: SubscriptionCheckoutStatus = "failed") => {
			if (settled) return;
			settled = true;
			input.onStatusChange?.({
				status,
				message: toPaymentErrorMessage(error),
			});
			reject(new Error(toPaymentErrorMessage(error)));
		};
		const resolveOnce = (value: VerifyPaymentResponse) => {
			if (settled) return;
			settled = true;
			input.onStatusChange?.({
				status: "completed",
				message: "Payment successful. Subscription activated.",
			});
			resolve(value);
		};

		const checkout = new RazorpayCheckout({
			key: created.checkout.keyId,
			subscription_id: created.checkout.subscriptionId,
			name: "Witzo AI",
			description: created.checkout.description,
			prefill: {
				email: input.user.email,
				name: input.user.fullName ?? "",
				contact: input.user.phoneNumber ?? "",
			},
			handler: async (response: Record<string, unknown>) => {
				input.onStatusChange?.({
					status: "verifying_payment",
					message: "Verifying payment...",
				});
				try {
					const payload: RazorpaySuccessPayload = {
						razorpay_subscription_id: String(response.razorpay_subscription_id ?? ""),
						razorpay_payment_id: String(response.razorpay_payment_id ?? ""),
						razorpay_order_id: String(response.razorpay_order_id ?? ""),
						razorpay_signature: String(response.razorpay_signature ?? ""),
					};
					const verified = await verifyUserPayment(payload);
					resolveOnce(verified);
				} catch (error) {
					const normalizedMessage = error instanceof Error ? error.message.toLowerCase().trim() : "";
					if (normalizedMessage.includes(ACTIVATION_PENDING_HINT)) {
						input.onStatusChange?.({
							status: "activation_pending",
							message: "Payment received. Activating subscription...",
						});
						const activated = await waitForSubscriptionActivation(created.checkout.subscriptionId);
						if (activated?.subscription) {
							resolveOnce({
								subscription: activated.subscription,
								payment: {
									id: `activation-${Date.now()}`,
									razorpayPaymentId: String(response.razorpay_payment_id ?? ""),
									amount: created.checkout.amount,
									currency: created.checkout.currency,
									status: "captured",
									createdAt: new Date().toISOString(),
								},
							});
							return;
						}
					}
					rejectOnce(error, "failed");
				}
			},
			modal: {
				ondismiss: () => {
					rejectOnce(new Error(PAYMENT_NOT_CHANGED_MESSAGE), "cancelled");
				},
			},
		});

		checkout.on("payment.failed", (failed: Record<string, unknown>) => {
			const errorDetails = (failed.error as Record<string, unknown> | undefined) ?? {};
			rejectOnce(new Error(String(errorDetails.description ?? PAYMENT_NOT_CHANGED_MESSAGE)), "failed");
		});

		try {
			input.onStatusChange?.({
				status: "checkout_opening",
				message: "Opening secure Razorpay checkout...",
			});
			checkout.open();
			input.onStatusChange?.({
				status: "checkout_opened",
				message: "Complete payment in the Razorpay popup.",
			});
		} catch (error) {
			rejectOnce(new Error("Payment popup was blocked. Your plan has not been changed."), "failed");
		}
	});
}
