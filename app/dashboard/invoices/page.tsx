"use client";

import { useAuth } from "@/providers/AuthProvider";
import { fetchPaymentHistory, PaymentRecord } from "@/providers/subscription";
import { ArrowLeft, CheckCircle2, Clock, Download, FileText, Loader2, XCircle } from "lucide-react";
import Link from "next/link";
import { useEffect, useState } from "react";
import { toast } from "sonner";

function formatAmount(cents: number, currency = "USD"): string {
	return new Intl.NumberFormat("en-US", { style: "currency", currency }).format(cents / 100);
}

function formatDate(iso: string): string {
	return new Date(iso).toLocaleDateString(undefined, {
		year: "numeric",
		month: "short",
		day: "numeric",
	});
}

function formatTime(iso: string): string {
	return new Date(iso).toLocaleTimeString(undefined, {
		hour: "2-digit",
		minute: "2-digit",
	});
}

function StatusBadge({ status }: { status: string }) {
	switch (status) {
		case "completed":
			return (
				<span className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full text-xs font-medium bg-emerald-100 text-emerald-800 dark:bg-emerald-500/10 dark:text-emerald-400">
					<CheckCircle2 size={12} /> Paid
				</span>
			);
		case "pending":
			return (
				<span className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full text-xs font-medium bg-amber-100 text-amber-800 dark:bg-amber-500/10 dark:text-amber-400">
					<Clock size={12} /> Pending
				</span>
			);
		case "failed":
		case "refunded":
			return (
				<span className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full text-xs font-medium bg-rose-100 text-rose-800 dark:bg-rose-500/10 dark:text-rose-400">
					<XCircle size={12} /> {status.charAt(0).toUpperCase() + status.slice(1)}
				</span>
			);
		default:
			return (
				<span className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full text-xs font-medium bg-gray-100 text-gray-700 dark:bg-white/5 dark:text-white/60">
					{status}
				</span>
			);
	}
}

function getPlanName(record: PaymentRecord): string {
	if (record.raw_payload) {
		const payload = record.raw_payload as Record<string, unknown>;
		// Try to get plan name from customData in raw_payload
		const customData = payload.custom_data as Record<string, unknown> | undefined;
		if (customData?.plan_name) return String(customData.plan_name);
		// Try items array
		const items = payload.items as Array<Record<string, unknown>> | undefined;
		if (Array.isArray(items) && items[0]) {
			const price = items[0].price as Record<string, unknown> | undefined;
			if (price?.description) return String(price.description);
		}
	}
	return record.plan_id ? `Plan #${record.plan_id}` : "Subscription";
}

function getPaddleInvoiceUrl(record: PaymentRecord): string | null {
	if (!record.raw_payload) return null;
	const payload = record.raw_payload as Record<string, unknown>;
	return (
		(payload.invoice_url as string) ||
		(payload.invoiceUrl as string) ||
		(payload.receipt_url as string) ||
		(payload.receiptUrl as string) ||
		null
	);
}

export default function InvoicesPage() {
	const { user } = useAuth();
	const [payments, setPayments] = useState<PaymentRecord[]>([]);
	const [loading, setLoading] = useState(true);

	useEffect(() => {
		if (!user) return;
		fetchPaymentHistory()
			.then(setPayments)
			.catch(() => toast.error("Failed to load payment history."))
			.finally(() => setLoading(false));
	}, [user]);

	if (!user) {
		return (
			<div className="flex h-full items-center justify-center p-8">
				<p className="text-gray-600 dark:text-white/60">Please login to view invoices.</p>
			</div>
		);
	}

	return (
		<div className="OverflowPanel px-2">
			<div className="mx-auto bg-white dark:bg-[#0A0A0A] px-5 dark:border-[#2A2A2A] pb-10 rounded-[5px]">
				<div className="pt-7">
					{/* Header */}
					<div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-10">
						<div>
							<h1 className="!text-[24px] lg:text-[36px]! !font-normal dark:text-white text-[#202224]">
								Invoices & Payments
							</h1>
							<p className="dark:text-white/60 text-base !mb-0 mt-1">Your full payment history</p>
						</div>
						<Link
							href="/dashboard/subscription"
							className="inline-flex items-center gap-2 px-4 py-2 rounded-lg border border-gray-200 dark:border-[#2A2A2A] text-sm text-gray-600 dark:text-white/70 hover:text-gray-900 dark:hover:text-white transition-colors self-start sm:self-auto"
						>
							<ArrowLeft size={14} />
							Back to Subscription
						</Link>
					</div>

					{loading ? (
						<div className="flex items-center justify-center py-20">
							<Loader2 className="h-8 w-8 animate-spin text-[#8280FF]" />
						</div>
					) : payments.length === 0 ? (
						<div className="flex flex-col items-center justify-center py-20 gap-4">
							<div className="rounded-full p-5 bg-[#F3F4F8] dark:bg-[#121212]">
								<FileText className="h-10 w-10 text-gray-400 dark:text-white/30" />
							</div>
							<div className="text-center">
								<p className="text-gray-600 dark:text-white/60 font-medium">No invoices yet</p>
								<p className="text-sm text-gray-400 dark:text-white/30 mt-1">
									Your payment history will appear here after your first purchase.
								</p>
							</div>
							<Link
								href="/dashboard/subscription"
								className="mt-2 px-5 py-2.5 rounded-lg text-sm font-semibold text-white"
								style={{ background: "linear-gradient(135deg,#471791,#7908fb,#bd23a1,#fe4d3a)" }}
							>
								View Plans
							</Link>
						</div>
					) : (
						<div className="space-y-3">
							{/* Summary bar */}
							<div className="grid grid-cols-2 sm:grid-cols-3 gap-4 mb-6">
								<div className="rounded-[5px] bg-[#F3F4F8] dark:bg-[#121212] p-4">
									<p className="text-xs dark:text-white/40 mb-1">Total Payments</p>
									<p className="text-2xl font-semibold dark:text-white">{payments.length}</p>
								</div>
								<div className="rounded-[5px] bg-[#F3F4F8] dark:bg-[#121212] p-4">
									<p className="text-xs dark:text-white/40 mb-1">Total Paid</p>
									<p className="text-2xl font-semibold dark:text-white">
										{formatAmount(
											payments
												.filter((p) => p.payment_status === "completed")
												.reduce((sum, p) => sum + (p.amount ?? 0), 0),
										)}
									</p>
								</div>
								<div className="rounded-[5px] bg-[#F3F4F8] dark:bg-[#121212] p-4 col-span-2 sm:col-span-1">
									<p className="text-xs dark:text-white/40 mb-1">Last Payment</p>
									<p className="text-lg font-semibold dark:text-white">
										{payments[0] ? formatDate(payments[0].created_at) : "—"}
									</p>
								</div>
							</div>

							{/* Invoice table */}
							<div className="rounded-[5px] border border-gray-200 dark:border-[#2A2A2A] overflow-hidden">
								{/* Desktop header */}
								<div className="hidden sm:grid grid-cols-[1fr_120px_120px_120px_60px] gap-4 px-5 py-3 bg-[#F3F4F8] dark:bg-[#121212] text-xs font-semibold text-gray-500 dark:text-white/40 uppercase tracking-wide border-b border-gray-200 dark:border-[#2A2A2A]">
									<span>Description</span>
									<span>Date</span>
									<span>Amount</span>
									<span>Status</span>
									<span></span>
								</div>

								{payments.map((record, idx) => {
									const invoiceUrl = getPaddleInvoiceUrl(record);
									const invoiceDownloadUrl =
										invoiceUrl ||
										(record.paddle_transaction_id && record.payment_status === "completed"
											? `/api/auth/payments/${encodeURIComponent(record.paddle_transaction_id)}/invoice`
											: null);
									const planName = getPlanName(record);

									return (
										<div
											key={record.id}
											className={`grid grid-cols-1 sm:grid-cols-[1fr_120px_120px_120px_60px] gap-2 sm:gap-4 px-5 py-4 ${
												idx !== payments.length - 1 ? "border-b border-gray-100 dark:border-[#1A1A1A]" : ""
											} hover:bg-gray-50 dark:hover:bg-white/[0.02] transition-colors`}
										>
											{/* Description */}
											<div>
												<p className="font-medium dark:text-white capitalize">{planName}</p>
												{record.paddle_transaction_id && (
													<p className="text-xs font-mono text-gray-400 dark:text-white/30 mt-0.5 truncate">
														{record.paddle_transaction_id}
													</p>
												)}
											</div>

											{/* Date */}
											<div className="sm:self-center">
												<p className="text-sm dark:text-white/70">{formatDate(record.created_at)}</p>
												<p className="text-xs text-gray-400 dark:text-white/30">{formatTime(record.created_at)}</p>
											</div>

											{/* Amount */}
											<div className="sm:self-center">
												<p className="text-sm font-semibold dark:text-white">
													{formatAmount(record.amount ?? 0, record.currency)}
												</p>
											</div>

											{/* Status */}
											<div className="sm:self-center">
												<StatusBadge status={record.payment_status} />
											</div>

											{/* Download */}
											<div className="sm:self-center">
												{invoiceDownloadUrl ? (
													<a
														href={invoiceDownloadUrl}
														target="_blank"
														rel="noopener noreferrer"
														className="inline-flex items-center justify-center h-8 w-8 rounded-md border border-gray-200 dark:border-[#2A2A2A] text-gray-500 dark:text-white/40 hover:text-gray-900 dark:hover:text-white hover:border-gray-400 dark:hover:border-white/30 transition-colors"
														title="Download invoice"
													>
														<Download size={14} />
													</a>
												) : (
													<div className="h-8 w-8 rounded-md border border-gray-100 dark:border-[#1A1A1A] flex items-center justify-center text-gray-300 dark:text-white/10">
														<Download size={14} />
													</div>
												)}
											</div>
										</div>
									);
								})}
							</div>

							<p className="text-xs text-gray-400 dark:text-white/30 text-center pt-2">
								Showing last {payments.length} payment{payments.length !== 1 ? "s" : ""}
							</p>
						</div>
					)}
				</div>
			</div>
		</div>
	);
}
