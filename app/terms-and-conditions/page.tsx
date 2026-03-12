import type { Metadata } from "next";

import LegalDocument from "@/components/Molecules/LegalDocument/LegalDocument";

export const metadata: Metadata = {
	title: "Terms and Conditions | Witzo",
	description: "Read the Terms and Conditions governing access to and use of the Witzo platform and related services.",
};

export default function TermsAndConditionsPage() {
	return (
		<LegalDocument title="Terms and Conditions" lastUpdated="March 2026">
			<p>
				These Terms and Conditions ("Terms") govern your access to and use of the Witzo AI platform, website, and
				related services operated by Webomindapps Private Limited ("Webomindapps", "Witzo", "we", "our", or "us").
			</p>
			<p>
				By accessing or using Witzo, you agree to be bound by these Terms. If you do not agree to these Terms, you must
				not use the service.
			</p>

			<section>
				<h2 className="mb-4 mt-10 text-2xl font-semibold text-white">1. About Witzo</h2>
				<p className="mb-4">
					Witzo is an AI chat agent platform that allows businesses to train and deploy AI assistants using their
					website content and documents.
				</p>
				<p className="mb-4">The platform enables businesses to:</p>
				<ul className="mb-8 list-disc space-y-3 pl-6">
					<li>Train AI on website pages and documents</li>
					<li>Embed an AI chat widget on their website</li>
					<li>Automate responses to visitor questions</li>
					<li>Capture leads and monitor conversations through the dashboard</li>
				</ul>
			</section>

			<section>
				<h2 className="mb-4 mt-10 text-2xl font-semibold text-white">2. Account Registration</h2>
				<p className="mb-4">To use certain features of the platform, you must create an account.</p>
				<p className="mb-4">You agree to:</p>
				<ul className="mb-4 list-disc space-y-3 pl-6">
					<li>Provide accurate and complete information</li>
					<li>Maintain the security of your account credentials</li>
					<li>Accept responsibility for all activities that occur under your account</li>
				</ul>
				<p className="mb-8">If you believe your account has been compromised, you must notify us immediately.</p>
			</section>

			<section>
				<h2 className="mb-4 mt-10 text-2xl font-semibold text-white">3. Acceptable Use</h2>
				<p className="mb-4">You agree not to use the Witzo platform to:</p>
				<ul className="mb-4 list-disc space-y-3 pl-6">
					<li>Engage in unlawful activities</li>
					<li>Distribute harmful, abusive, or misleading content</li>
					<li>Attempt unauthorized access to systems or data</li>
					<li>Interfere with the functionality of the platform</li>
					<li>Use the service for spam, fraud, or malicious activities</li>
				</ul>
				<p className="mb-8">We reserve the right to suspend or terminate accounts that violate these rules.</p>
			</section>

			<section>
				<h2 className="mb-4 mt-10 text-2xl font-semibold text-white">4. Subscription Plans and Billing</h2>
				<p className="mb-4">
					Witzo offers both free and paid subscription plans with different usage limits and capabilities.
				</p>
				<p className="mb-4">Paid subscriptions may include additional features such as:</p>
				<ul className="mb-4 list-disc space-y-3 pl-6">
					<li>Increased usage limits</li>
					<li>Additional data sources</li>
					<li>Advanced customization</li>
					<li>Analytics and lead tracking features</li>
				</ul>
				<p className="mb-8">Subscriptions may renew automatically depending on the selected billing cycle.</p>
			</section>

			<section>
				<h2 className="mb-4 mt-10 text-2xl font-semibold text-white">5. Payments and Merchant of Record</h2>
				<p className="mb-4">
					Payments for Witzo subscriptions are processed by Paddle, which acts as the Merchant of Record.
				</p>
				<p className="mb-4">This means:</p>
				<ul className="mb-4 list-disc space-y-3 pl-6">
					<li>Paddle processes payments and invoices</li>
					<li>Paddle manages tax collection where applicable</li>
					<li>Paddle processes refund requests</li>
					<li>Your bank or card statement may show charges from Paddle rather than Witzo.</li>
				</ul>
				<p className="mb-8">
					By purchasing a subscription, you agree to Paddle&apos;s consumer terms:{" "}
					<a
						href="https://www.paddle.com/legal/invoiced-consumer-terms"
						target="_blank"
						rel="noopener noreferrer"
						className="text-blue-400 underline"
					>
						https://www.paddle.com/legal/invoiced-consumer-terms
					</a>
				</p>
			</section>

			<section>
				<h2 className="mb-4 mt-10 text-2xl font-semibold text-white">6. Refunds</h2>
				<p className="mb-4">Witzo offers a 30-day money-back guarantee for purchases made through Paddle.</p>
				<p className="mb-4">
					If you are not satisfied with the service, you may request a refund within 30 days of the original purchase
					date.
				</p>
				<p className="mb-4">
					Refunds are processed in accordance with Paddle&apos;s refund procedures and will be issued to the original
					payment method used during checkout.
				</p>
				<p className="mb-8">
					Refund requests can be submitted through Paddle support or through the Witzo support channels.
				</p>
			</section>

			<section>
				<h2 className="mb-4 mt-10 text-2xl font-semibold text-white">7. Cancellation</h2>
				<p className="mb-4">You may cancel your subscription at any time to prevent future billing.</p>
				<p className="mb-4">Cancellation stops future charges but does not affect the current billing period.</p>
				<p className="mb-8">Your subscription will remain active until the end of the current billing cycle.</p>
			</section>

			<section>
				<h2 className="mb-4 mt-10 text-2xl font-semibold text-white">8. User Content</h2>
				<p className="mb-4">When using the platform, you may provide content including:</p>
				<ul className="mb-4 list-disc space-y-3 pl-6">
					<li>Website pages</li>
					<li>Documents</li>
					<li>Text data</li>
					<li>Chat conversations</li>
				</ul>
				<p className="mb-4">You retain ownership of your content.</p>
				<p className="mb-4">
					By using Witzo, you grant Webomindapps permission to process and analyze this content for the purpose of
					providing the service.
				</p>
				<p className="mb-8">
					You are responsible for ensuring that you have the rights to upload and use the content provided.
				</p>
			</section>

			<section>
				<h2 className="mb-4 mt-10 text-2xl font-semibold text-white">9. AI Generated Responses</h2>
				<p className="mb-4">Witzo uses artificial intelligence to generate responses during conversations.</p>
				<p className="mb-4">
					AI-generated responses are based on the content available in your training sources and may not always be
					accurate or complete.
				</p>
				<p className="mb-8">
					You are responsible for reviewing and verifying AI-generated responses before relying on them for business or
					operational decisions.
				</p>
			</section>

			<section>
				<h2 className="mb-4 mt-10 text-2xl font-semibold text-white">10. Intellectual Property</h2>
				<p className="mb-4">
					All intellectual property rights related to the Witzo platform, including software, design, branding, and
					technology, are owned by Webomindapps Private Limited.
				</p>
				<p className="mb-4">
					Users are granted a limited, non-exclusive license to use the platform according to these Terms.
				</p>
				<p className="mb-4">You may not:</p>
				<ul className="mb-8 list-disc space-y-3 pl-6">
					<li>Copy or reproduce the platform</li>
					<li>Reverse engineer the software</li>
					<li>Create derivative works without permission</li>
				</ul>
			</section>

			<section>
				<h2 className="mb-4 mt-10 text-2xl font-semibold text-white">11. Service Availability</h2>
				<p className="mb-4">
					We aim to provide reliable service but do not guarantee uninterrupted or error-free operation.
				</p>
				<p className="mb-4">Service interruptions may occur due to:</p>
				<ul className="mb-4 list-disc space-y-3 pl-6">
					<li>Maintenance</li>
					<li>Infrastructure issues</li>
					<li>Third-party service disruptions</li>
					<li>Technical failures</li>
				</ul>
				<p className="mb-8">We are not liable for temporary downtime or loss of access.</p>
			</section>

			<section>
				<h2 className="mb-4 mt-10 text-2xl font-semibold text-white">12. Limitation of Liability</h2>
				<p className="mb-4">
					To the maximum extent permitted by law, Webomindapps Private Limited will not be liable for any indirect,
					incidental, or consequential damages resulting from the use of the Witzo platform.
				</p>
				<p className="mb-4">This includes loss of profits, business interruption, or loss of data.</p>
				<p className="mb-8">Your use of the service is at your own risk.</p>
			</section>

			<section>
				<h2 className="mb-4 mt-10 text-2xl font-semibold text-white">13. Third-Party Services</h2>
				<p className="mb-4">Witzo may rely on third-party services for certain functionality, including:</p>
				<ul className="mb-4 list-disc space-y-3 pl-6">
					<li>Payment processing (Paddle)</li>
					<li>Cloud hosting infrastructure</li>
					<li>AI model providers</li>
				</ul>
				<p className="mb-8">These services operate under their own terms and privacy policies.</p>
			</section>

			<section>
				<h2 className="mb-4 mt-10 text-2xl font-semibold text-white">14. Termination</h2>
				<p className="mb-4">We may suspend or terminate your access to the service if:</p>
				<ul className="mb-4 list-disc space-y-3 pl-6">
					<li>You violate these Terms</li>
					<li>Fraudulent or abusive activity is detected</li>
					<li>The platform is misused</li>
				</ul>
				<p className="mb-8">Termination may result in loss of access to the platform and related data.</p>
			</section>

			<section>
				<h2 className="mb-4 mt-10 text-2xl font-semibold text-white">15. Changes to These Terms</h2>
				<p className="mb-4">We may update these Terms from time to time.</p>
				<p className="mb-8">
					The updated version will be published on this page with the revised date. Continued use of the service after
					updates are published constitutes acceptance of the revised Terms.
				</p>
			</section>

			<section>
				<h2 className="mb-4 mt-10 text-2xl font-semibold text-white">16. Governing Law</h2>
				<p className="mb-8">
					These Terms are governed by the laws of the jurisdiction in which Webomindapps Private Limited operates.
				</p>
			</section>

			<section>
				<h2 className="mb-4 mt-10 text-2xl font-semibold text-white">17. Contact Information</h2>
				<p className="mb-4">If you have questions regarding these Terms and Conditions, you may contact:</p>
				<p className="mb-4">Webomindapps Private Limited</p>
				<p className="mb-4">Operator of the Witzo AI Platform</p>
				<p>Support contact details are available on the Witzo website.</p>
			</section>
		</LegalDocument>
	);
}
