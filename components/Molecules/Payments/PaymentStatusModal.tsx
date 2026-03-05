"use client";

import { motion, AnimatePresence } from "framer-motion";
import { CheckCircle2, Clock3, Frown, Loader2, XCircle } from "lucide-react";
import { SubscriptionCheckoutStatus } from "@/providers/subscription";

type PaymentStatusModalProps = {
	open: boolean;
	status: SubscriptionCheckoutStatus;
	title: string;
	message: string;
	onClose: () => void;
};

const statusLabel: Record<SubscriptionCheckoutStatus, string> = {
	creating_subscription: "Processing",
	checkout_opening: "Processing",
	checkout_opened: "Processing",
	verifying_payment: "Verifying",
	activation_pending: "Activation Pending",
	completed: "Success",
	cancelled: "Cancelled",
	failed: "Failed",
};

const statusColorClass: Record<SubscriptionCheckoutStatus, string> = {
	creating_subscription: "text-blue-600",
	checkout_opening: "text-blue-600",
	checkout_opened: "text-blue-600",
	verifying_payment: "text-blue-600",
	activation_pending: "text-amber-600",
	completed: "text-emerald-600",
	cancelled: "text-gray-600",
	failed: "text-rose-600",
};

const closableStatuses: SubscriptionCheckoutStatus[] = ["completed", "cancelled", "failed"];

function StatusGraphic({ status }: { status: SubscriptionCheckoutStatus }) {
	if (status === "completed") {
		return (
			<div className="relative flex h-24 w-24 items-center justify-center">
				<motion.div
					initial={{ scale: 0.7, opacity: 0.5 }}
					animate={{ scale: 1, opacity: 1 }}
					transition={{ type: "spring", stiffness: 200, damping: 12 }}
					className="absolute inset-0 rounded-full bg-emerald-100"
				/>
				<CheckCircle2 className="relative h-12 w-12 text-emerald-600" />
				<motion.span
					className="absolute -top-1 left-3 h-2 w-2 rounded-full bg-emerald-400"
					animate={{ y: [-4, -12, -4], opacity: [0.4, 1, 0.4] }}
					transition={{ repeat: Infinity, duration: 1.2 }}
				/>
				<motion.span
					className="absolute top-3 -right-1 h-2 w-2 rounded-full bg-lime-400"
					animate={{ y: [-3, -9, -3], opacity: [0.4, 1, 0.4] }}
					transition={{ repeat: Infinity, duration: 1.3, delay: 0.2 }}
				/>
				<motion.span
					className="absolute -bottom-1 right-2 h-2 w-2 rounded-full bg-emerald-400"
					animate={{ y: [3, -6, 3], opacity: [0.4, 1, 0.4] }}
					transition={{ repeat: Infinity, duration: 1.1, delay: 0.35 }}
				/>
			</div>
		);
	}

	if (status === "failed" || status === "cancelled") {
		return (
			<div className="relative flex h-24 w-24 items-center justify-center">
				<motion.div
					animate={{ rotate: [0, -8, 8, -6, 6, 0] }}
					transition={{ duration: 0.6 }}
					className="absolute inset-0 rounded-full bg-rose-100"
				/>
				{status === "failed" ? (
					<XCircle className="relative h-12 w-12 text-rose-600" />
				) : (
					<Frown className="relative h-12 w-12 text-gray-600" />
				)}
			</div>
		);
	}

	if (status === "activation_pending") {
		return (
			<div className="relative flex h-24 w-24 items-center justify-center">
				<motion.div
					className="absolute inset-0 rounded-full border-4 border-amber-200"
					animate={{ rotate: 360 }}
					transition={{ repeat: Infinity, duration: 2, ease: "linear" }}
				/>
				<Clock3 className="relative h-11 w-11 text-amber-600" />
			</div>
		);
	}

	return (
		<div className="relative flex h-24 w-24 items-center justify-center">
			<motion.div
				className="absolute inset-0 rounded-full border-4 border-blue-200 border-t-blue-600"
				animate={{ rotate: 360 }}
				transition={{ repeat: Infinity, duration: 1, ease: "linear" }}
			/>
			<Loader2 className="relative h-10 w-10 animate-spin text-blue-600" />
		</div>
	);
}

export default function PaymentStatusModal({ open, status, title, message, onClose }: PaymentStatusModalProps) {
	const canClose = closableStatuses.includes(status);

	return (
		<AnimatePresence>
			{open ? (
				<motion.div
					initial={{ opacity: 0 }}
					animate={{ opacity: 1 }}
					exit={{ opacity: 0 }}
					className="fixed inset-0 z-[100] flex items-center justify-center bg-black/55 px-4 backdrop-blur-[1px]"
				>
					<motion.div
						initial={{ y: 20, scale: 0.95, opacity: 0 }}
						animate={{ y: 0, scale: 1, opacity: 1 }}
						exit={{ y: 20, scale: 0.95, opacity: 0 }}
						transition={{ duration: 0.2 }}
						className="w-full max-w-md rounded-2xl bg-white p-6 shadow-2xl"
					>
						<div className="flex items-center justify-between">
							<span className={`text-sm font-semibold ${statusColorClass[status]}`}>{statusLabel[status]}</span>
							{canClose ? (
								<button
									type="button"
									onClick={onClose}
									className="rounded-md border border-gray-200 px-2 py-1 text-xs text-gray-700 hover:bg-gray-50"
								>
									Close
								</button>
							) : null}
						</div>

						<div className="mt-4 flex flex-col items-center text-center">
							<StatusGraphic status={status} />
							<h3 className="mt-4 text-lg font-semibold text-gray-900">{title}</h3>
							<p className="mt-2 text-sm text-gray-600">{message}</p>
						</div>
					</motion.div>
				</motion.div>
			) : null}
		</AnimatePresence>
	);
}
