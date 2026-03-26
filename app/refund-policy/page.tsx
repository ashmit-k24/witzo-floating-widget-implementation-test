import type { Metadata } from "next";

import LegalDocument from "@/components/Molecules/LegalDocument/LegalDocument";

export const metadata: Metadata = {
	title: "Refund Policy | Witzo",
	description: "Read the Witzo refund policy for subscription payments processed through Paddle.",
};

export default function RefundPolicyPage() {
	return (
		<LegalDocument title="Refund Policy" lastUpdated="March 2026">
			<p className="mb-8">
				At Witzo, we aim to keep things simple and transparent when it comes to payments and refunds.
			</p>
			<p className="">
				All payments on our platform are securely processed by{" "}
				<a
					href="https://www.paddle.com/"
					target="_blank"
					rel="noopener noreferrer"
					className="text-blue-500 hover:underline"
				>
					Paddle
				</a>
				, our trusted payment partner and Merchant of Record. This means that when you make a purchase, Paddle manages
				the transaction, billing, and any refund requests.
			</p>

			<h2 className="mb-4 mt-10 text-2xl font-semibold text-black/80">Refunds</h2>
			<div className="space-y-4">
				<p>
					If you are a consumer, you may be eligible to request a refund within
					<b> 14 days of your purchase or subscription</b>
					renewal, in line with applicable consumer protection laws.
				</p>
				<p>
					All refund requests are handled directly by Paddle. They review each request in accordance with their Buyer
					Terms and determine the outcome, including eligibility and timelines.
				</p>
				<p>Witzo does not process or make decisions regarding refunds.</p>
			</div>

			<h2 className="mb-4 mt-10 text-2xl font-semibold text-black/80">How to Request a Refund</h2>
			<div className="space-y-4">
				<p>To request a refund or get help with a payment, please contact Paddle directly:</p>
				<ul className="mb-8 list-disc space-y-2 pl-6 ">
					<li>
						Visit:{" "}
						<a
							href="https://paddle.net"
							target="_blank"
							rel="noopener noreferrer"
							className="text-blue-500 hover:underline"
						>
							https://paddle.net
						</a>
					</li>
					<li>Use the support link provided in your purchase confirmation email</li>
				</ul>
				<p>Paddle’s support team will review your request and process any eligible refund.</p>
			</div>

			<h2 className="mb-4 mt-10 text-2xl font-semibold text-black/80">Need Help?</h2>
			<div className="space-y-4">
				<p>
					If you have any questions about your purchase or need assistance, you can always reach out to the Witzo
					support team at{" "}
					<a href="mailto:info@witzo.ai" className="text-blue-500 hover:underline">
						info@witzo.ai
					</a>{" "}
					or visit our{" "}
					<a href="/contact-us" className="text-blue-500 hover:underline">
						Contact Us
					</a>{" "}
					page.
				</p>
				<p>
					We’re happy to help guide you and point you in the right direction. However, please note that all refund
					requests and payment-related decisions are handled directly by Paddle.
				</p>
			</div>

			<h2 className="mb-4 mt-10 text-2xl font-semibold text-black/80 flex items-center gap-2">Subscriptions</h2>
			<div className="space-y-4">
				<p>You’re in full control of your subscription:</p>
				<ul className="mb-8 list-disc space-y-2 pl-6 ">
					<li>You can cancel your subscription at any time</li>
					<li>Cancellation will stop future billing</li>
					<li>You’ll continue to have access until the end of your current billing period</li>
				</ul>
				<p>Any refund requests related to subscriptions are handled by Paddle as per their terms.</p>
			</div>

			<h2 className="mb-4 mt-10 text-2xl font-semibold text-black/80">Processing Time</h2>
			<p className="mb-8 ">
				If a refund is approved, it will be issued to your original payment method. The time it takes to reflect in your
				account may vary depending on your payment provider.
			</p>

			<h2 className="mb-4 mt-10 text-2xl font-semibold text-black/80">A Quick Note</h2>
			<p className="mb-8 ">
				Since Paddle manages all transactions on our behalf, we rely on their policies and processes to ensure refunds
				are handled fairly and securely for all customers.
			</p>
		</LegalDocument>
	);
}
