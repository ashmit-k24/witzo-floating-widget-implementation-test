import type { Metadata } from "next";

import LegalDocument from "@/components/Molecules/LegalDocument/LegalDocument";

export const metadata: Metadata = {
	title: "Refund Policy | Witzo",
	description: "Read the Witzo refund policy for subscription payments processed through Stripe.",
};

export default function RefundPolicyPage() {
	return (
		<LegalDocument title="Refund Policy">
			<p>
				This Refund Policy describes the terms under which Witzo provides refunds for subscription payments processed
				through Stripe.
			</p>
			<p>By purchasing a Witzo subscription, you agree to this Refund Policy.</p>

			<section>
				<h2 className="mb-4 mt-10 text-2xl font-semibold text-white">30-Day Money-Back Guarantee</h2>
				<p className="mb-4">
					Witzo offers a 30-day money-back guarantee for the first payment of a new paid subscription.
				</p>
				<p className="mb-4">
					If you are not satisfied with the service, you may request a full refund within 30 days from the date of the
					initial purchase.
				</p>
				<p className="mb-4">
					Refund requests submitted within this period will be processed without requiring justification.
				</p>
				<p className="mb-8">Refunds will be issued to the original payment method used during checkout.</p>
			</section>

			<section>
				<h2 className="mb-4 mt-10 text-2xl font-semibold text-white">Eligible Purchases</h2>
				<p className="mb-4">
					Refunds are available only for the first subscription payment made for a Witzo paid plan.
				</p>
				<p className="mb-4">The following conditions apply:</p>
				<ul className="mb-4 list-disc space-y-3 pl-6">
					<li>The request must be submitted within 30 calendar days of the original payment date.</li>
					<li>The payment must have been processed through Stripe.</li>
					<li>The refund request must come from the account holder or billing contact.</li>
				</ul>
				<p className="mb-8">
					If the request meets these conditions, a full refund of the subscription fee will be issued.
				</p>
			</section>

			<section>
				<h2 className="mb-4 mt-10 text-2xl font-semibold text-white">Non-Refundable Payments</h2>
				<p className="mb-4">The following payments are not eligible for refunds:</p>
				<ul className="mb-8 list-disc space-y-3 pl-6">
					<li>Subscription renewal charges</li>
					<li>Plan upgrades or downgrades</li>
					<li>Add-on purchases</li>
					<li>Usage-based charges or overage fees</li>
					<li>Payments older than 30 days</li>
					<li>Accounts that have already received a refund for the same subscription</li>
				</ul>
			</section>

			<section>
				<h2 className="mb-4 mt-10 text-2xl font-semibold text-white">Subscription Cancellation</h2>
				<p className="mb-4">You may cancel your subscription at any time.</p>
				<p className="mb-4">
					Cancellation prevents future billing, but it does not automatically create a refund unless the request is made
					within the 30-day refund window.
				</p>
				<p className="mb-8">
					After cancellation, your subscription will remain active until the end of the current billing cycle.
				</p>
			</section>

			<section>
				<h2 className="mb-4 mt-10 text-2xl font-semibold text-white">Refund Request Process</h2>
				<p className="mb-4">To request a refund, contact our support team and provide the following information:</p>
				<ul className="mb-4 list-disc space-y-3 pl-6">
					<li>Account email address</li>
					<li>Date of purchase</li>
					<li>Payment confirmation or invoice (if available)</li>
				</ul>
				<p className="mb-4">Our support team will review the request and verify the payment through Stripe.</p>
				<p className="mb-8">
					If the request meets the eligibility criteria, the refund will be approved and processed.
				</p>
			</section>

			<section>
				<h2 className="mb-4 mt-10 text-2xl font-semibold text-white">Refund Processing</h2>
				<p className="mb-4">All refunds are processed through Stripe, our payment provider.</p>
				<p className="mb-4">After the refund is issued:</p>
				<ul className="mb-4 list-disc space-y-3 pl-6">
					<li>The refund will be sent to the original payment method.</li>
					<li>Processing times depend on the card issuer or bank.</li>
					<li>Most refunds appear within 5 to 10 business days.</li>
				</ul>
				<p className="mb-8">In some cases, international banks may take longer to post the refund.</p>
			</section>

			<section>
				<h2 className="mb-4 mt-10 text-2xl font-semibold text-white">Chargebacks</h2>
				<p className="mb-8">
					If a chargeback is initiated through your bank or card provider instead of contacting support, the associated
					Witzo account may be temporarily suspended while the dispute is reviewed. We recommend contacting our support
					team first to resolve billing concerns.
				</p>
			</section>

			<section>
				<h2 className="mb-4 mt-10 text-2xl font-semibold text-white">Abuse Prevention</h2>
				<p className="mb-4">
					Witzo reserves the right to deny refund requests in cases of suspected abuse or fraudulent behavior,
					including:
				</p>
				<ul className="mb-4 list-disc space-y-3 pl-6">
					<li>Repeated purchase-refund cycles</li>
					<li>Excessive usage followed by refund requests</li>
					<li>Violations of the Terms of Service</li>
				</ul>
				<p className="mb-8">Accounts involved in such activity may be restricted or terminated.</p>
			</section>

			<section>
				<h2 className="mb-4 mt-10 text-2xl font-semibold text-white">Payment Provider</h2>
				<p className="mb-4">
					Payments for Witzo subscriptions are processed securely through Stripe, a global payment processing platform.
				</p>
				<p className="mb-8">
					Witzo does not store full credit card information. All payment data is handled according to Stripe&apos;s
					security and compliance standards.
				</p>
			</section>

			<section>
				<h2 className="mb-4 mt-10 text-2xl font-semibold text-white">Policy Updates</h2>
				<p className="mb-8">
					Witzo may update this Refund Policy from time to time. Updates will apply to purchases made after the revised
					policy is published on this page. Existing purchases remain governed by the policy in effect at the time of
					payment.
				</p>
			</section>
		</LegalDocument>
	);
}
