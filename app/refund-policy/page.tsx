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
			<p>
				Payments for Witzo subscriptions are processed by Paddle, which acts as the Merchant of Record for all
				transactions. Paddle handles billing, payment processing, tax collection, and refunds for purchases made through
				the platform.
			</p>
			<p className="mb-8">
				By purchasing Witzo through Paddle, you agree to Paddle&apos;s consumer terms:{" "}
				<a
					href="https://www.paddle.com/legal/invoiced-consumer-terms"
					target="_blank"
					rel="noopener noreferrer"
					className="text-blue-400 underline"
				>
					https://www.paddle.com/legal/invoiced-consumer-terms
				</a>
			</p>

			<section>
				<h2 className="mb-4 mt-10 text-2xl font-semibold text-white">Merchant of Record</h2>
				<p className="mb-4">
					All purchases of Witzo subscriptions are made through Paddle.com Market Limited or Paddle.com Inc., depending
					on your location.
				</p>
				<p className="mb-4">Paddle is the official Merchant of Record for these transactions. This means:</p>
				<ul className="mb-8 list-disc space-y-3 pl-6">
					<li>Paddle manages payment processing and invoicing.</li>
					<li>Paddle collects and remits applicable taxes.</li>
					<li>Paddle processes refund requests.</li>
					<li>
						Your bank or card statement may show the payment as being made to Paddle rather than directly to Witzo.
					</li>
				</ul>
			</section>

			<section>
				<h2 className="mb-4 mt-10 text-2xl font-semibold text-white">30-Day Money-Back Guarantee</h2>
				<p className="mb-4">Witzo offers a 30-day money-back guarantee for purchases made through Paddle.</p>
				<p className="mb-4">
					If you are not satisfied with the service, you may request a refund within 30 days from the original purchase
					date.
				</p>
				<p className="mb-4">
					Refund requests submitted within this period will be processed in accordance with Paddle&apos;s refund
					procedures.
				</p>
				<p className="mb-8">Approved refunds will be issued to the original payment method used during checkout.</p>
			</section>

			<section>
				<h2 className="mb-4 mt-10 text-2xl font-semibold text-white">Requesting a Refund</h2>
				<p className="mb-4">Refund requests can be submitted through Paddle or by contacting Witzo support.</p>
				<p className="mb-4">
					You can contact Paddle directly at:{" "}
					<a href="https://paddle.net" target="_blank" rel="noopener noreferrer" className="text-blue-400 underline">
						https://paddle.net
					</a>
				</p>
				<p className="mb-4">When requesting a refund, you may be asked to provide:</p>
				<ul className="mb-4 list-disc space-y-3 pl-6">
					<li>The email address used for the purchase.</li>
					<li>The Paddle transaction receipt or invoice.</li>
					<li>The purchase date.</li>
				</ul>
				<p className="mb-8">
					Paddle will review the request and process the refund if it meets the applicable refund policy requirements.
				</p>
			</section>

			<section>
				<h2 className="mb-4 mt-10 text-2xl font-semibold text-white">Refund Processing</h2>
				<p className="mb-4">If a refund is approved:</p>
				<ul className="mb-4 list-disc space-y-3 pl-6">
					<li>The refund will be issued to the original payment method used for the purchase.</li>
					<li>Processing times depend on the bank or card provider.</li>
					<li>Most refunds are completed within 5 to 10 business days.</li>
				</ul>
			</section>

			<section>
				<h2 className="mb-4 mt-10 text-2xl font-semibold text-white">Subscription Billing</h2>
				<p className="mb-4">Witzo subscriptions may be billed on a recurring basis depending on the selected plan.</p>
				<p className="mb-4">
					Subscriptions renew automatically at the end of each billing period unless cancelled before the renewal date.
				</p>
				<p className="mb-4">You may cancel your subscription at any time to stop future billing.</p>
				<p className="mb-8">Cancellation will prevent future charges but does not affect the current billing period.</p>
			</section>

			<section>
				<h2 className="mb-4 mt-10 text-2xl font-semibold text-white">Payment Disputes</h2>
				<p className="mb-8">
					If you experience a billing issue, we recommend contacting Paddle support first to resolve the matter.
					Initiating a chargeback through your bank without contacting Paddle may delay resolution and could temporarily
					restrict access to the service while the dispute is reviewed.
				</p>
			</section>

			<section>
				<h2 className="mb-4 mt-10 text-2xl font-semibold text-white">Policy Updates</h2>
				<p className="mb-8">
					This refund policy may be updated from time to time to reflect changes in payment processing policies or legal
					requirements. The most recent version will always be available on this page.
				</p>
			</section>
		</LegalDocument>
	);
}
