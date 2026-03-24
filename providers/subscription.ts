"use client";

import { frontendAxios } from "@/config/axios";
import { BillingCycle, BillingPlan, CurrentSubscriptionData } from "@/types/subscription";

type PaddleEvent = {
	name: string;
	data?: Record<string, unknown>;
};

declare global {
	interface Window {
		Paddle?: {
			Environment: {
				set: (environment: "sandbox" | "production") => void;
			};
			Initialize: (options: { token: string; eventCallback?: (event: PaddleEvent) => void }) => void;
			Checkout: {
				open: (options: {
					transactionId?: string;
					items?: Array<{ priceId: string; quantity: number }>;
					customer?: { email?: string };
					settings?: { displayMode?: "overlay" | "inline"; successUrl?: string };
				}) => void;
			};
		};
	}
}

type ApiEnvelope<T> = {
	success?: boolean;
	message?: string;
	data?: T;
};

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

// Routes Paddle events to the currently active checkout handler
let paddleEventHandler: ((event: PaddleEvent) => void) | null = null;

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
		params: { _t: Date.now() },
		headers: { "Cache-Control": "no-cache", Pragma: "no-cache" },
	});
	return extractData(response);
}

export async function fetchCurrentSubscription(): Promise<CurrentSubscriptionData> {
	const response = await frontendAxios.get<ApiEnvelope<CurrentSubscriptionData>>("/auth/subscription/current");
	return extractData(response);
}

async function getCheckoutInfo(payload: { planId: number; billingCycle: BillingCycle }): Promise<CheckoutInfoResponse> {
	const response = await frontendAxios.post<ApiEnvelope<CheckoutInfoResponse>>(
		"/auth/subscription/checkout-info",
		payload,
	);
	return extractData(response);
}

async function getPaddleRuntimeConfig(): Promise<PaddleRuntimeConfig> {
	const response = await frontendAxios.get<ApiEnvelope<PaddleRuntimeConfig>>("/auth/subscription/paddle-runtime");
	return extractData(response);
}

export async function cancelUserSubscription(cancelAtCycleEnd: boolean): Promise<CurrentSubscriptionData> {
	const response = await frontendAxios.post<ApiEnvelope<CurrentSubscriptionData>>("/auth/subscription/cancel", {
		cancelAtCycleEnd,
	});
	return extractData(response);
}

export async function ensurePaddleScriptLoaded(): Promise<void> {
	if (typeof window === "undefined") {
		throw new Error("Paddle checkout can only run in the browser.");
	}
	if (window.Paddle) {
		return;
	}
	if (paddleLoader) {
		return paddleLoader;
	}

	paddleLoader = new Promise<void>((resolve, reject) => {
		const existingScript = document.querySelector("script[data-paddle-checkout='true']") as HTMLScriptElement | null;
		if (existingScript) {
			existingScript.addEventListener("load", () => resolve());
			existingScript.addEventListener("error", () => reject(new Error("Failed to load Paddle checkout script.")));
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

function assertValidPaddleClientToken(clientToken: string): void {
	if (!clientToken) {
		throw new Error("Paddle client token is missing. Please contact support.");
	}
	if (!/^(test|live)_/.test(clientToken)) {
		throw new Error("Paddle client token is invalid. Please contact support.");
	}
}

function ensurePaddleInitialized(config: PaddleRuntimeConfig): void {
	if (!window.Paddle) return;

	const clientToken = config.clientToken.trim();
	assertValidPaddleClientToken(clientToken);

	if (initializedPaddleConfig) {
		const sameToken = initializedPaddleConfig.clientToken === clientToken;
		const sameEnv = initializedPaddleConfig.environment === config.environment;
		if (!sameToken || !sameEnv) {
			throw new Error("Paddle was already initialized with a different configuration. Please refresh the page.");
		}
		return;
	}

	if (config.environment === "sandbox") {
		window.Paddle.Environment.set("sandbox");
	}

	window.Paddle.Initialize({
		token: clientToken,
		eventCallback: (event: PaddleEvent) => {
			paddleEventHandler?.(event);
		},
	});

	initializedPaddleConfig = { clientToken, environment: config.environment };
}

async function preparePaddle(): Promise<void> {
	await ensurePaddleScriptLoaded();
	if (!window.Paddle) throw new Error("Paddle checkout is not available.");
	ensurePaddleInitialized(await getPaddleRuntimeConfig());
}

function pollForActivation(
	onStatusChange: (payload: SubscriptionCheckoutStatusPayload) => void,
	resolve: () => void,
	reject: (err: Error) => void,
): void {
	onStatusChange({ status: "activation_pending", message: "Verifying your payment..." });

	const pollStart = Date.now();
	const poll = setInterval(async () => {
		try {
			const sub = await fetchCurrentSubscription();
			const isActive = sub.subscription?.status === "active" || sub.subscription?.status === "trialing";
			if (isActive) {
				clearInterval(poll);
				paddleEventHandler = null;
				onStatusChange({ status: "completed", message: "Payment successful! Your plan is now active." });
				resolve();
			} else if (Date.now() - pollStart > 60000) {
				clearInterval(poll);
				paddleEventHandler = null;
				onStatusChange({
					status: "activation_pending",
					message: "Your payment was received. Plan activation may take a moment — please refresh.",
				});
				resolve();
			}
		} catch {
			clearInterval(poll);
			paddleEventHandler = null;
			reject(new Error("Failed to verify subscription activation."));
		}
	}, 3000);
}

export async function openPaddleTransactionCheckout(
	transactionId: string,
	onStatusChange?: (payload: SubscriptionCheckoutStatusPayload) => void,
): Promise<void> {
	const notify = onStatusChange ?? (() => {});

	notify({ status: "checkout_opening", message: "Loading payment form..." });
	await preparePaddle();

	return new Promise<void>((resolve, reject) => {
		// Set up event handler BEFORE opening checkout
		paddleEventHandler = (event: PaddleEvent) => {
			if (event.name === "checkout.completed") {
				// Payment submitted — wait for webhook to activate subscription
				pollForActivation(notify, resolve, reject);
			} else if (event.name === "checkout.closed") {
				// User closed the overlay without paying
				paddleEventHandler = null;
				notify({ status: "cancelled", message: "Payment cancelled. Your plan has not been changed." });
				resolve();
			}
		};

		window.Paddle!.Checkout.open({
			transactionId,
			settings: { displayMode: "overlay" },
		});

		notify({ status: "checkout_opened", message: "Complete your payment in the checkout overlay." });
	});
}

export async function initializeHostedPaddleCheckoutPage(): Promise<void> {
	await preparePaddle();
}

export async function startSubscriptionCheckout(input: {
	planId: number;
	billingCycle: BillingCycle;
	onStatusChange?: (payload: SubscriptionCheckoutStatusPayload) => void;
}): Promise<void> {
	input.onStatusChange?.({ status: "loading_checkout", message: "Preparing your subscription..." });

	const checkoutInfo = await getCheckoutInfo({
		planId: input.planId,
		billingCycle: input.billingCycle,
	});

	await openPaddleTransactionCheckout(checkoutInfo.transactionId, input.onStatusChange);
}
