"use client";

import { fetchCurrentSubscription } from "@/providers/subscription";
import { CurrentSubscriptionData } from "@/types/subscription";
import { CheckCircle2, Clock, Loader2, XCircle } from "lucide-react";
import Link from "next/link";
import { useSearchParams } from "next/navigation";
import { Suspense, useEffect, useRef, useState } from "react";

type PageStatus = "checking" | "success" | "failed" | "pending";

const MAX_POLLS = 3;
const POLL_INTERVAL_MS = 5000;

function formatAmount(cents: number, currency = "USD"): string {
	return new Intl.NumberFormat("en-US", { style: "currency", currency }).format(cents / 100);
}

function formatDate(iso: string | null): string {
	if (!iso) return "—";
	return new Date(iso).toLocaleDateString(undefined, { year: "numeric", month: "long", day: "numeric" });
}

export default function PaymentStatusPage() {
	return (
		<Suspense
			fallback={
				<div className="min-h-screen bg-[#07030a] flex items-center justify-center">
					<Loader2 className="w-10 h-10 animate-spin text-purple-400" />
				</div>
			}
		>
			<PaymentStatusInner />
		</Suspense>
	);
}

function PaymentStatusInner() {
	const searchParams = useSearchParams();
	const txn = searchParams.get("txn") ?? "";
	const planParam = searchParams.get("plan") ?? "";
	const cycleParam = searchParams.get("cycle") ?? "";

	const [status, setStatus] = useState<PageStatus>("checking");
	const [sub, setSub] = useState<CurrentSubscriptionData | null>(null);
	const [pollCount, setPollCount] = useState(0);
	const [errorMsg, setErrorMsg] = useState("");
	const pollRef = useRef<ReturnType<typeof setInterval> | null>(null);

	const stopPolling = () => {
		if (pollRef.current) {
			clearInterval(pollRef.current);
			pollRef.current = null;
		}
	};

	useEffect(() => {
		let count = 0;

		const check = async () => {
			try {
				const data = await fetchCurrentSubscription();
				setSub(data);
				const isActive = data.subscription?.status === "active" || data.subscription?.status === "trialing";

				if (isActive) {
					stopPolling();
					setStatus("success");
					return;
				}
			} catch {
				// ignore fetch errors during polling
			}

			count += 1;
			setPollCount(count);

			if (count >= MAX_POLLS) {
				stopPolling();
				setStatus("pending");
			}
		};

		// First check immediately
		void check();
		pollRef.current = setInterval(check, POLL_INTERVAL_MS);

		return () => stopPolling();
	}, []);

	return (
		<div className="min-h-screen bg-[#07030a] text-white flex items-center justify-center px-4">
			<div className="w-full max-w-lg">
				{status === "checking" && <CheckingView pollCount={pollCount} />}
				{status === "success" && <SuccessView sub={sub} txn={txn} planParam={planParam} cycleParam={cycleParam} />}
				{status === "pending" && <PendingView txn={txn} planParam={planParam} cycleParam={cycleParam} />}
				{status === "failed" && <FailedView message={errorMsg} planParam={planParam} cycleParam={cycleParam} />}
			</div>
		</div>
	);
}

function CheckingView({ pollCount }: { pollCount: number }) {
	return (
		<div className="text-center space-y-6">
			<Loader2 className="w-14 h-14 animate-spin text-purple-400 mx-auto" />
			<div>
				<h1 className="text-2xl font-semibold mb-2">Verifying Payment</h1>
				<p className="text-white/60">
					Checking your subscription status
					{pollCount > 0 ? ` (attempt ${pollCount}/${MAX_POLLS})` : ""}…
				</p>
			</div>
		</div>
	);
}

function SuccessView({
	sub,
	txn,
	planParam,
	cycleParam,
}: {
	sub: CurrentSubscriptionData | null;
	txn: string;
	planParam: string;
	cycleParam: string;
}) {
	const subscription = sub?.subscription;
	const plan = sub?.currentPlan;

	return (
		<div className="space-y-6">
			{/* Header */}
			<div className="text-center space-y-3">
				<CheckCircle2 className="w-14 h-14 text-emerald-400 mx-auto" />
				<h1 className="text-2xl font-semibold">Payment Successful!</h1>
				<p className="text-white/60">Your subscription is now active.</p>
			</div>

			{/* Subscription card */}
			<div className="bg-[#100b1e] border border-[#1e1035] rounded-xl p-6 space-y-4">
				<h2 className="text-sm font-semibold text-purple-400 uppercase tracking-wide">Subscription Details</h2>
				<div className="grid grid-cols-2 gap-3 text-sm">
					<Detail label="Plan" value={plan?.name ? capitalise(plan.name) : capitalise(planParam)} />
					<Detail label="Billing" value={capitalise(subscription?.billingCycle ?? cycleParam)} />
					<Detail
						label="Status"
						value={<span className="text-emerald-400 font-medium">{capitalise(subscription?.status ?? "Active")}</span>}
					/>
					<Detail label="Next Billing" value={formatDate(subscription?.nextBillingDate ?? null)} />
					{subscription?.paddleSubscriptionId && (
						<Detail
							label="Subscription ID"
							value={<span className="font-mono text-xs text-white/50">{subscription.paddleSubscriptionId}</span>}
						/>
					)}
					{txn && (
						<Detail label="Transaction ID" value={<span className="font-mono text-xs text-white/50">{txn}</span>} />
					)}
				</div>
			</div>

			{/* Actions */}
			<div className="flex flex-col gap-3">
				<Link
					href="/dashboard/subscription"
					className="block text-center py-3 rounded-lg font-semibold text-white"
					style={{ background: "linear-gradient(135deg,#471791,#7908fb,#bd23a1,#fe4d3a)" }}
				>
					Manage Subscription
				</Link>
				<Link
					href="/dashboard"
					className="block text-center py-3 rounded-lg border border-[#1e1035] text-white/70 hover:text-white transition-colors"
				>
					Go to Dashboard
				</Link>
			</div>
		</div>
	);
}

function PendingView({ txn, planParam, cycleParam }: { txn: string; planParam: string; cycleParam: string }) {
	return (
		<div className="space-y-6">
			<div className="text-center space-y-3">
				<Clock className="w-14 h-14 text-amber-400 mx-auto" />
				<h1 className="text-2xl font-semibold">Payment Received</h1>
				<p className="text-white/60">
					Your payment is being processed. Subscription activation may take up to 24 hours. You will receive a
					confirmation email once it is active.
				</p>
			</div>

			<div className="bg-[#100b1e] border border-[#1e1035] rounded-xl p-5 space-y-3 text-sm">
				<h2 className="text-sm font-semibold text-amber-400 uppercase tracking-wide">Order Summary</h2>
				{planParam && <Detail label="Plan" value={capitalise(planParam)} />}
				{cycleParam && <Detail label="Billing" value={capitalise(cycleParam)} />}
				{txn && (
					<Detail label="Transaction ID" value={<span className="font-mono text-xs text-white/50">{txn}</span>} />
				)}
				<Detail
					label="Status"
					value={<span className="text-amber-400 font-medium">Processing — up to 24 hours</span>}
				/>
			</div>

			<div className="flex flex-col gap-3">
				<Link
					href="/dashboard/subscription"
					className="block text-center py-3 rounded-lg font-semibold text-white"
					style={{ background: "linear-gradient(135deg,#471791,#7908fb,#bd23a1,#fe4d3a)" }}
				>
					Check Subscription Status
				</Link>
				<Link
					href="/dashboard"
					className="block text-center py-3 rounded-lg border border-[#1e1035] text-white/70 hover:text-white transition-colors"
				>
					Go to Dashboard
				</Link>
			</div>
		</div>
	);
}

function FailedView({ message, planParam, cycleParam }: { message: string; planParam: string; cycleParam: string }) {
	const retryParams = new URLSearchParams();
	if (planParam) retryParams.set("plan", planParam);
	if (cycleParam) retryParams.set("cycle", cycleParam);

	return (
		<div className="space-y-6">
			<div className="text-center space-y-3">
				<XCircle className="w-14 h-14 text-rose-400 mx-auto" />
				<h1 className="text-2xl font-semibold">Payment Failed</h1>
				<p className="text-white/60">{message || "Your payment could not be processed. No charges were made."}</p>
			</div>
			<div className="flex flex-col gap-3">
				<Link
					href={`/dashboard/subscription?${retryParams.toString()}`}
					className="block text-center py-3 rounded-lg font-semibold text-white"
					style={{ background: "linear-gradient(135deg,#471791,#7908fb,#bd23a1,#fe4d3a)" }}
				>
					Try Again
				</Link>
				<Link
					href="/dashboard"
					className="block text-center py-3 rounded-lg border border-[#1e1035] text-white/70 hover:text-white transition-colors"
				>
					Go to Dashboard
				</Link>
			</div>
		</div>
	);
}

function Detail({ label, value }: { label: string; value: React.ReactNode }) {
	return (
		<div>
			<p className="text-white/40 text-xs mb-0.5">{label}</p>
			<p className="text-white font-medium">{value}</p>
		</div>
	);
}

function capitalise(s: string): string {
	return s ? s.charAt(0).toUpperCase() + s.slice(1) : "";
}
