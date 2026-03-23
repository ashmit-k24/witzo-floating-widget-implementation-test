import type { Metadata } from "next";

import LegalDocument from "@/components/Molecules/LegalDocument/LegalDocument";

export const metadata: Metadata = {
	title: "Refund Policy | Witzo",
	description: "Read the Witzo refund policy for subscription payments processed through Paddle.",
};

export default function RefundPolicyPage() {
	return (
		<LegalDocument title="Refund Policy">
			<p className="mb-2">
				<strong>Last Updated:</strong> March 2026
			</p>

			<h2 className="mb-4 mt-10 text-2xl font-semibold text-white">Refund Policy</h2>
			<p>
				All payments for Witzo are processed securely through Paddle, our Merchant of Record. As Paddle acts as the
				reseller of our services, all refund requests, billing inquiries, and payment-related concerns are handled
				directly by Paddle in accordance with their Buyer Terms.
			</p>

			<h2 className="mb-4 mt-10 text-2xl font-semibold text-white">Refunds</h2>
			<p className="mb-8">
				Refunds are issued in line with Paddle’s refund policy and applicable consumer protection laws. Eligibility for
				refunds, including timeframes and conditions, is determined solely by Paddle. We do not independently grant or
				deny refunds.
			</p>

			<h2 className="mb-4 mt-10 text-2xl font-semibold text-white">How to Request a Refund</h2>
			<p className="mb-4">To request a refund, please contact Paddle directly via their support channels:</p>
			<ul className="mb-8 list-disc pl-6 space-y-2 text-zinc-400">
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
				<li>Use the &quot;Help&quot; or &quot;Contact&quot; options available on the website</li>
			</ul>

			<h2 className="mb-4 mt-10 text-2xl font-semibold text-white flex items-center gap-2">Subscriptions</h2>
			<p className="mb-4">If you have purchased a subscription:</p>
			<ul className="mb-8 list-disc pl-6 space-y-2 text-zinc-400">
				<li>You may cancel your subscription at any time</li>
				<li>Cancellation will stop future billing cycles</li>
				<li>Access will continue until the end of the current billing period</li>
				<li>Refunds for subscription payments are handled by Paddle as per their applicable terms</li>
			</ul>
		</LegalDocument>
	);
}
