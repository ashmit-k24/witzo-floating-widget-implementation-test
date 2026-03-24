"use client";

import { frontendAxios } from "@/config/axios";
import { BillingCycle, BillingPlan, CurrentSubscriptionData } from "@/types/subscription";

declare global {
	interface Window {
		Paddle?: {
			Environment: {
				set: (environment: "sandbox" | "production") => void;
			};
			Initialize: (options: { token: string }) => void;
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
	checkoutUrl: string;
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
		const sameEnvironment = initializedPaddleConfig.environment === config.environment;
		if (!sameToken || !sameEnvironment) {
			throw new Error("Paddle was already initialized with a different configuration. Please refresh the page.");
		}
		return;
	}

	if (config.environment === "sandbox") {
		window.Paddle.Environment.set("sandbox");
	}

	window.Paddle.Initialize({ token: clientToken });
	initializedPaddleConfig = {
		clientToken,
		environment: config.environment,
	};
}

export async function initializeHostedPaddleCheckoutPage(): Promise<void> {
	await ensurePaddleScriptLoaded();

	if (!window.Paddle) {
		throw new Error("Paddle checkout is not available.");
	}

	ensurePaddleInitialized(await getPaddleRuntimeConfig());
}

export async function startSubscriptionCheckout(input: {
	planId: number;
	billingCycle: BillingCycle;
	onStatusChange?: (payload: SubscriptionCheckoutStatusPayload) => void;
}): Promise<void> {
	input.onStatusChange?.({
		status: "loading_checkout",
		message: "Preparing your subscription...",
	});

	const checkoutInfo = await getCheckoutInfo({
		planId: input.planId,
		billingCycle: input.billingCycle,
	});

	if (typeof window === "undefined") {
		throw new Error("Paddle checkout can only run in the browser.");
	}

	input.onStatusChange?.({
		status: "checkout_opening",
		message: "Redirecting to secure Paddle checkout...",
	});

	window.location.assign(checkoutInfo.checkoutUrl);
}
