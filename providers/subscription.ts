"use client";

import { frontendAxios } from "@/config/axios";
import { BillingCycle, BillingPlan, CurrentSubscriptionData, PaymentStatusData } from "@/types/subscription";

type PaddleEvent = {
	name: string;
	data?: Record<string, unknown>;
};

declare global {
	interface Window {
		Paddle?: {
			Environment: { set: (env: "sandbox" | "production") => void };
			Initialize: (opts: { token: string; eventCallback?: (e: PaddleEvent) => void }) => void;
			Checkout: {
				open: (opts: {
					transactionId?: string;
					items?: Array<{ priceId: string; quantity: number }>;
					customer?: { email?: string };
					settings?: { displayMode?: "overlay" | "inline" };
				}) => void;
			};
		};
	}
}

type ApiEnvelope<T> = { success?: boolean; message?: string; data?: T };

type CheckoutInfoResponse = {
	priceId: string;
	billingCycle: BillingCycle;
	amount: number;
	currency: string;
	planName: string;
	description: string;
	transactionId: string;
};

type PaddleRuntimeConfig = {
	clientToken: string;
	environment: "sandbox" | "production";
};

export type PaymentRecord = {
	id: string;
	paddle_transaction_id: string | null;
	plan_id: number | null;
	amount: number;
	currency: string;
	payment_status: string;
	created_at: string;
	raw_payload: Record<string, unknown> | null;
};

export type SubscriptionCheckoutStatus =
	| "loading_checkout"
	| "checkout_opening"
	| "checkout_opened"
	| "activation_pending"
	| "completed"
	| "cancelled"
	| "failed";

export type SubscriptionCheckoutStatusPayload = {
	status: SubscriptionCheckoutStatus;
	message: string;
};

let paddleLoader: Promise<void> | null = null;
let initializedPaddleConfig: PaddleRuntimeConfig | null = null;
let paddleEventHandler: ((event: PaddleEvent) => void) | null = null;

function extractData<T>(response: { status: number; data: ApiEnvelope<T> }): T {
	if (response.status >= 400) {
		const msg = response.status === 429 ? "Request failed" : (response.data?.message ?? "Request failed");
		throw new Error(msg);
	}
	if (!response.data?.data) throw new Error(response.data?.message ?? "Invalid response payload");
	return response.data.data;
}

export async function fetchBillingPlans(): Promise<BillingPlan[]> {
	const r = await frontendAxios.get<ApiEnvelope<BillingPlan[]>>("/auth/plans", {
		params: { _t: Date.now() },
		headers: { "Cache-Control": "no-cache", Pragma: "no-cache" },
	});
	return extractData(r);
}

export async function fetchCurrentSubscription(): Promise<CurrentSubscriptionData> {
	const r = await frontendAxios.get<ApiEnvelope<CurrentSubscriptionData>>("/auth/subscription/current");
	return extractData(r);
}

export async function fetchPaymentHistory(): Promise<PaymentRecord[]> {
	const r = await frontendAxios.get<ApiEnvelope<PaymentRecord[]>>("/auth/payments");
	return extractData(r);
}

export async function fetchPaymentStatus(transactionId: string): Promise<PaymentStatusData> {
	const r = await frontendAxios.get<ApiEnvelope<PaymentStatusData>>(
		`/auth/payments/${encodeURIComponent(transactionId)}/status`,
	);
	return extractData(r);
}

async function getCheckoutInfo(payload: { planId: number; billingCycle: BillingCycle }): Promise<CheckoutInfoResponse> {
	const r = await frontendAxios.post<ApiEnvelope<CheckoutInfoResponse>>("/auth/subscription/checkout-info", payload);
	return extractData(r);
}

async function getPaddleRuntimeConfig(): Promise<PaddleRuntimeConfig> {
	const r = await frontendAxios.get<ApiEnvelope<PaddleRuntimeConfig>>("/auth/subscription/paddle-runtime");
	return extractData(r);
}

export async function cancelUserSubscription(cancelAtCycleEnd: boolean): Promise<CurrentSubscriptionData> {
	const r = await frontendAxios.post<ApiEnvelope<CurrentSubscriptionData>>("/auth/subscription/cancel", {
		cancelAtCycleEnd,
	});
	return extractData(r);
}

export async function ensurePaddleScriptLoaded(): Promise<void> {
	if (typeof window === "undefined") throw new Error("Paddle checkout can only run in the browser.");
	if (window.Paddle) return;
	if (paddleLoader) return paddleLoader;

	paddleLoader = new Promise<void>((resolve, reject) => {
		const existing = document.querySelector("script[data-paddle-checkout='true']") as HTMLScriptElement | null;
		if (existing) {
			existing.addEventListener("load", () => resolve());
			existing.addEventListener("error", () => reject(new Error("Failed to load Paddle checkout script.")));
			return;
		}
		const script = document.createElement("script");
		script.src = "https://cdn.paddle.com/paddle/v2/paddle.js";
		script.async = true;
		script.dataset.paddleCheckout = "true";
		script.onload = () => resolve();
		script.onerror = () => reject(new Error("Failed to load Paddle checkout script."));
		document.body.appendChild(script);
	});
	return paddleLoader;
}

function ensurePaddleInitialized(config: PaddleRuntimeConfig): void {
	if (!window.Paddle) return;
	const token = config.clientToken.trim();
	if (!token || !/^(test|live)_/.test(token)) throw new Error("Paddle client token is invalid.");

	if (initializedPaddleConfig) {
		if (initializedPaddleConfig.clientToken !== token || initializedPaddleConfig.environment !== config.environment) {
			throw new Error("Paddle already initialized with different config. Please refresh.");
		}
		return;
	}

	if (config.environment === "sandbox") window.Paddle.Environment.set("sandbox");

	window.Paddle.Initialize({
		token,
		eventCallback: (event: PaddleEvent) => {
			paddleEventHandler?.(event);
		},
	});
	initializedPaddleConfig = { clientToken: token, environment: config.environment };
}

async function preparePaddle(): Promise<void> {
	await ensurePaddleScriptLoaded();
	if (!window.Paddle) throw new Error("Paddle checkout is not available.");
	ensurePaddleInitialized(await getPaddleRuntimeConfig());
}

export async function initializeHostedPaddleCheckoutPage(): Promise<void> {
	await preparePaddle();
}

/**
 * Opens the Paddle overlay for a given transactionId.
 * On checkout.completed → redirects to /payment-status.
 * On checkout.closed (no payment) → calls onCancel.
 */
export async function openPaddleTransactionCheckout(
	transactionId: string,
	opts: {
		planName?: string;
		billingCycle?: string;
		onCancel?: () => void;
		onOpen?: () => void;
	} = {},
): Promise<void> {
	await preparePaddle();

	return new Promise<void>((resolve) => {
		paddleEventHandler = (event: PaddleEvent) => {
			if (event.name === "checkout.completed") {
				paddleEventHandler = null;
				// Redirect to dedicated payment-status page
				const params = new URLSearchParams({ txn: transactionId });
				if (opts.planName) params.set("plan", opts.planName);
				if (opts.billingCycle) params.set("cycle", opts.billingCycle);
				window.location.assign(`/payment-status?${params.toString()}`);
				resolve();
			} else if (event.name === "checkout.closed") {
				paddleEventHandler = null;
				opts.onCancel?.();
				resolve();
			}
		};

		window.Paddle!.Checkout.open({
			transactionId,
			settings: { displayMode: "overlay" },
		});

		opts.onOpen?.();
	});
}

export async function startSubscriptionCheckout(input: {
	planId: number;
	billingCycle: BillingCycle;
	planName?: string;
	onLoading?: () => void;
	onCancel?: () => void;
	onOpen?: () => void;
}): Promise<void> {
	input.onLoading?.();
	const info = await getCheckoutInfo({ planId: input.planId, billingCycle: input.billingCycle });
	await openPaddleTransactionCheckout(info.transactionId, {
		planName: input.planName ?? info.planName,
		billingCycle: input.billingCycle,
		onCancel: input.onCancel,
		onOpen: input.onOpen,
	});
}

export async function upgradeSubscription(input: {
	planId: number;
	billingCycle: BillingCycle;
}): Promise<CurrentSubscriptionData> {
	const r = await frontendAxios.post<ApiEnvelope<CurrentSubscriptionData>>("/auth/subscription/upgrade", input);
	return extractData(r);
}
