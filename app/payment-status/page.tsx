"use client";

import { fetchPaymentStatus } from "@/providers/subscription";
import { PaymentStatusData } from "@/types/subscription";
import { CheckCircle2, Clock, Download, Loader2, XCircle } from "lucide-react";
import Link from "next/link";
import { useSearchParams } from "next/navigation";
import { Suspense, useEffect, useMemo, useRef, useState } from "react";

type PageStatus = "checking" | "success" | "failed" | "pending";

const MAX_POLLS = 6;
const POLL_INTERVAL_MS = 5000;

function formatAmount(cents: number | null, currency = "USD"): string {
	if (typeof cents !== "number") return "-";
	return new Intl.NumberFormat("en-US", {
		style: "currency",
		currency,
	}).format(cents / 100);
}

function formatDate(iso: string | null): string {
	if (!iso) return "-";
	return new Date(iso).toLocaleDateString(undefined, {
		year: "numeric",
		month: "long",
		day: "numeric",
	});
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
	const [payment, setPayment] = useState<PaymentStatusData | null>(null);
	const [pollCount, setPollCount] = useState(0);
	const [errorMsg, setErrorMsg] = useState("");
	const pollRef = useRef<ReturnType<typeof setInterval> | null>(null);

	const invoiceUrl = useMemo(() => {
		if (!txn) return null;
		return payment?.invoiceUrl ?? `/api/auth/payments/${encodeURIComponent(txn)}/invoice`;
	}, [payment?.invoiceUrl, txn]);

	const stopPolling = () => {
		if (pollRef.current) {
			clearInterval(pollRef.current);
			pollRef.current = null;
		}
	};

	useEffect(() => {
		if (!txn) {
			setStatus("failed");
			setErrorMsg("Missing transaction id.");
			return;
		}

		let count = 0;

		const check = async () => {
			try {
				const data = await fetchPaymentStatus(txn);
				setPayment(data);

				const isSubscriptionActive = data.subscriptionStatus === "active" || data.subscriptionStatus === "trialing";

				if (data.paymentStatus === "failed") {
					stopPolling();
					setStatus("failed");
					setErrorMsg("Your payment was not completed.");
					return;
				}

				if (data.paymentStatus === "success" && (isSubscriptionActive || data.subscriptionStatus === null)) {
					stopPolling();
					setStatus("success");
					return;
				}

				if (data.paymentStatus === "pending" || (data.paymentStatus === "success" && !isSubscriptionActive)) {
					setStatus("pending");
				}
			} catch (error) {
				const message = error instanceof Error ? error.message : "Unable to verify payment.";
				setErrorMsg(message);
			}

			count += 1;
			setPollCount(count);

			if (count >= MAX_POLLS) {
				stopPolling();
				setStatus((prev) => (prev === "success" || prev === "failed" ? prev : "pending"));
			}
		};

		void check();
		pollRef.current = setInterval(check, POLL_INTERVAL_MS);

		return () => stopPolling();
	}, [txn]);

	return (
		<div className="min-h-screen bg-[#07030a] text-white flex items-center justify-center px-4">
			<div className="w-full max-w-lg">
				{status === "checking" && <CheckingView pollCount={pollCount} />}
				{status === "success" && (
					<SuccessView
						payment={payment}
						txn={txn}
						planParam={planParam}
						cycleParam={cycleParam}
						invoiceUrl={invoiceUrl}
					/>
				)}
				{status === "pending" && (
					<PendingView payment={payment} txn={txn} planParam={planParam} cycleParam={cycleParam} />
				)}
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
					Checking your transaction
					{pollCount > 0 ? ` (attempt ${pollCount}/${MAX_POLLS})` : ""}
					...
				</p>
			</div>
		</div>
	);
}

function SuccessView({
	payment,
	txn,
	planParam,
	cycleParam,
	invoiceUrl,
}: {
	payment: PaymentStatusData | null;
	txn: string;
	planParam: string;
	cycleParam: string;
	invoiceUrl: string | null;
}) {
	return (
		<div className="space-y-6">
			<div className="text-center space-y-3">
				<CheckCircle2 className="w-14 h-14 text-emerald-400 mx-auto" />
				<h1 className="text-2xl font-semibold">Payment Successful</h1>
				<p className="text-white/60">Your payment has been completed.</p>
			</div>

			<div className="bg-[#100b1e] border border-[#1e1035] rounded-xl p-6 space-y-4">
				<h2 className="text-sm font-semibold text-purple-400 uppercase tracking-wide">Payment Details</h2>
				<div className="grid grid-cols-2 gap-3 text-sm">
					<Detail label="Plan" value={capitalise(payment?.planName ?? planParam)} />
					<Detail label="Billing" value={capitalise(payment?.billingCycle ?? cycleParam)} />
					<Detail label="Amount" value={formatAmount(payment?.amount ?? null, payment?.currency ?? "USD")} />
					<Detail
						label="Subscription"
						value={
							<span className="text-emerald-400 font-medium">
								{capitalise(payment?.subscriptionStatus ?? "active")}
							</span>
						}
					/>
					<Detail label="Next Billing" value={formatDate(payment?.nextBillingDate ?? null)} />
					{txn ? (
						<Detail label="Transaction ID" value={<span className="font-mono text-xs text-white/50">{txn}</span>} />
					) : null}
				</div>
			</div>

			<div className="flex flex-col gap-3">
				<Link
					href="/dashboard/subscription"
					className="block text-center py-3 rounded-lg font-semibold text-white"
					style={{
						background: "linear-gradient(135deg,#471791,#7908fb,#bd23a1,#fe4d3a)",
					}}
				>
					Manage Subscription
				</Link>
				{invoiceUrl ? (
					<Link
						href={invoiceUrl}
						target="_blank"
						rel="noopener noreferrer"
						className="flex items-center justify-center gap-2 py-3 rounded-lg border border-[#1e1035] text-white/80 hover:text-white transition-colors"
					>
						<Download className="h-4 w-4" />
						Download Invoice
					</Link>
				) : null}
			</div>
		</div>
	);
}

function PendingView({
	payment,
	txn,
	planParam,
	cycleParam,
}: {
	payment: PaymentStatusData | null;
	txn: string;
	planParam: string;
	cycleParam: string;
}) {
	return (
		<div className="space-y-6">
			<div className="text-center space-y-3">
				<Clock className="w-14 h-14 text-amber-400 mx-auto" />
				<h1 className="text-2xl font-semibold">Payment Pending</h1>
				<p className="text-white/60">Your payment or subscription activation is still being processed.</p>
			</div>

			<div className="bg-[#100b1e] border border-[#1e1035] rounded-xl p-5 space-y-3 text-sm">
				<h2 className="text-sm font-semibold text-amber-400 uppercase tracking-wide">Order Summary</h2>
				{planParam || payment?.planName ? (
					<Detail label="Plan" value={capitalise(payment?.planName ?? planParam)} />
				) : null}
				{cycleParam || payment?.billingCycle ? (
					<Detail label="Billing" value={capitalise(payment?.billingCycle ?? cycleParam)} />
				) : null}
				<Detail
					label="Status"
					value={
						<span className="text-amber-400 font-medium">{capitalise(payment?.transactionStatus ?? "pending")}</span>
					}
				/>
				{txn ? (
					<Detail label="Transaction ID" value={<span className="font-mono text-xs text-white/50">{txn}</span>} />
				) : null}
			</div>

			<div className="flex flex-col gap-3">
				<Link
					href="/dashboard/subscription"
					className="block text-center py-3 rounded-lg font-semibold text-white"
					style={{
						background: "linear-gradient(135deg,#471791,#7908fb,#bd23a1,#fe4d3a)",
					}}
				>
					Check Subscription
				</Link>
				<Link
					href="/dashboard/invoices"
					className="block text-center py-3 rounded-lg border border-[#1e1035] text-white/70 hover:text-white transition-colors"
				>
					View Invoices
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
				<p className="text-white/60">{message || "Your payment could not be processed."}</p>
			</div>
			<div className="flex flex-col gap-3">
				<Link
					href={`/dashboard/subscription${retryParams.toString() ? `?${retryParams.toString()}` : ""}`}
					className="block text-center py-3 rounded-lg font-semibold text-white"
					style={{
						background: "linear-gradient(135deg,#471791,#7908fb,#bd23a1,#fe4d3a)",
					}}
				>
					Try Again
				</Link>
				<Link
					href="/dashboard/subscription"
					className="block text-center py-3 rounded-lg border border-[#1e1035] text-white/70 hover:text-white transition-colors"
				>
					Back to Billing
				</Link>
			</div>
		</div>
	);
}

function Detail({ label, value }: { label: string; value: React.ReactNode }) {
	return (
		<div>
			<p className="text-white/40 text-xs mb-0.5">{label}</p>
			<p className="text-white font-medium">{value || "-"}</p>
		</div>
	);
}

function capitalise(s: string | null): string {
	return s ? s.charAt(0).toUpperCase() + s.slice(1) : "-";
}
