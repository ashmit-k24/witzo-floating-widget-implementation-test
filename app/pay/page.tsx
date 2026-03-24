"use client";

import { initializeHostedPaddleCheckoutPage } from "@/providers/subscription";
import { useEffect, useState } from "react";

export default function PaddlePaymentLinkPage() {
	const [message, setMessage] = useState("Preparing secure Paddle checkout...");

	useEffect(() => {
		const boot = async () => {
			try {
				await initializeHostedPaddleCheckoutPage();
				const hasTransactionParam = new URLSearchParams(window.location.search).has("_ptxn");
				setMessage(
					hasTransactionParam
						? "Opening secure Paddle checkout..."
						: "This page is ready to be used as your Paddle default payment link.",
				);
			} catch (error) {
				setMessage(error instanceof Error ? error.message : "Unable to initialize Paddle checkout on this page.");
			}
		};

		void boot();
	}, []);

	return (
		<div className="min-h-screen bg-black text-white flex items-center justify-center px-6">
			<div className="max-w-xl text-center space-y-4">
				<h1 className="text-3xl font-semibold">Secure Payment</h1>
				<p className="text-white/70">{message}</p>
				<p className="text-sm text-white/50">
					If you are not redirected automatically, please return to Witzo and try checkout again.
				</p>
			</div>
		</div>
	);
}
