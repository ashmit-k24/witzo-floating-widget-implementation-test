import type { Metadata } from "next";

import LegalDocument from "@/components/Molecules/LegalDocument/LegalDocument";

export const metadata: Metadata = {
	title: "Terms and Conditions | Witzo",
	description: "Read the terms and conditions governing access to and use of the Witzo platform and services.",
};

export default function TermsAndConditionsPage() {
	return (
		<LegalDocument title="Terms and Conditions" lastUpdated="March 2026">
			<p>
				These Terms and Conditions govern your access to and use of the Witzo platform and related services. By
				accessing or using Witzo, you agree to be bound by these Terms. If you do not agree with these Terms, you should
				not use the service.
			</p>

			<section>
				<h2 className="mb-4 mt-10 text-2xl font-semibold text-white">1. Definitions</h2>
				<p className="mb-4">For the purpose of these Terms:</p>
				<ul className="mb-8 list-disc space-y-3 pl-6">
					<li>&quot;Witzo&quot; refers to the AI chatbot platform, website, dashboard, and related services.</li>
					<li>
						&quot;User&quot;, &quot;you&quot;, or &quot;customer&quot; refers to any individual or organization using
						the platform.
					</li>
					<li>
						&quot;Service&quot; refers to the Witzo AI chatbot platform, including training, deployment, analytics, and
						related features.
					</li>
					<li>
						&quot;Content&quot; refers to website data, uploaded documents, chatbot conversations, and other information
						processed through the platform.
					</li>
				</ul>
			</section>

			<section>
				<h2 className="mb-4 mt-10 text-2xl font-semibold text-white">2. Acceptance of Terms</h2>
				<p className="mb-4">
					By creating an account, purchasing a subscription, or using any part of the platform, you confirm that:
				</p>
				<ul className="mb-8 list-disc space-y-3 pl-6">
					<li>You are at least 18 years old.</li>
					<li>You have the legal authority to enter into this agreement.</li>
					<li>You agree to comply with these Terms and all applicable laws.</li>
				</ul>
			</section>

			<section>
				<h2 className="mb-4 mt-10 text-2xl font-semibold text-white">3. Description of the Service</h2>
				<p className="mb-4">
					Witzo is an AI-powered chatbot platform that allows businesses to train an AI assistant using:
				</p>
				<ul className="mb-4 list-disc space-y-3 pl-6">
					<li>Website content</li>
					<li>Uploaded documents</li>
					<li>Knowledge sources provided by the user</li>
				</ul>
				<p className="mb-8">
					The trained AI assistant can then be embedded on a website to interact with visitors, answer questions, and
					capture leads.
				</p>
			</section>

			<section>
				<h2 className="mb-4 mt-10 text-2xl font-semibold text-white">4. Account Registration</h2>
				<p className="mb-4">To access certain features of the platform, you must create an account. You agree to:</p>
				<ul className="mb-4 list-disc space-y-3 pl-6">
					<li>Provide accurate and complete information</li>
					<li>Maintain the confidentiality of your login credentials</li>
					<li>Accept responsibility for all activities under your account</li>
				</ul>
				<p className="mb-8">
					Witzo reserves the right to suspend or terminate accounts that provide false information or misuse the
					platform.
				</p>
			</section>

			<section>
				<h2 className="mb-4 mt-10 text-2xl font-semibold text-white">5. Subscription Plans and Billing</h2>
				<p className="mb-4">Witzo offers both free and paid subscription plans.</p>
				<p className="mb-4">
					Paid plans provide additional features such as increased limits, analytics capabilities, and customization
					options.
				</p>
				<p className="mb-4">Payments are processed through Stripe or other supported payment providers.</p>
				<p className="mb-4">By purchasing a subscription:</p>
				<ul className="mb-8 list-disc space-y-3 pl-6">
					<li>You authorize recurring billing for the selected plan.</li>
					<li>Subscriptions renew automatically at the end of each billing cycle unless cancelled.</li>
					<li>Prices may change with prior notice.</li>
				</ul>
			</section>

			<section>
				<h2 className="mb-4 mt-10 text-2xl font-semibold text-white">6. Refund Policy</h2>
				<p className="mb-4">
					Witzo provides a 30-day money-back guarantee for first-time purchases of paid subscription plans.
				</p>
				<p className="mb-4">Refund requests must be submitted within 30 days of the initial purchase date.</p>
				<p className="mb-4">Refunds apply only to the first subscription payment and do not apply to:</p>
				<ul className="mb-4 list-disc space-y-3 pl-6">
					<li>Subscription renewals</li>
					<li>Plan upgrades or downgrades</li>
					<li>Additional purchases or add-ons</li>
					<li>Usage-based charges</li>
				</ul>
				<p className="mb-8">Approved refunds will be issued to the original payment method used during checkout.</p>
			</section>

			<section>
				<h2 className="mb-4 mt-10 text-2xl font-semibold text-white">7. Cancellation Policy</h2>
				<p className="mb-4">You may cancel your subscription at any time.</p>
				<p className="mb-4">
					Cancellation will stop future billing but does not automatically result in a refund unless the request is made
					within the 30-day refund period.
				</p>
				<p className="mb-8">Your subscription will remain active until the end of the current billing cycle.</p>
			</section>

			<section>
				<h2 className="mb-4 mt-10 text-2xl font-semibold text-white">8. Acceptable Use</h2>
				<p className="mb-4">You agree not to use Witzo to:</p>
				<ul className="mb-4 list-disc space-y-3 pl-6">
					<li>Engage in illegal activities</li>
					<li>Distribute harmful, abusive, or misleading content</li>
					<li>Attempt to access systems without authorization</li>
					<li>Interfere with platform functionality</li>
					<li>Use the service for spam or fraudulent activities</li>
				</ul>
				<p className="mb-8">Violation of these rules may result in account suspension or termination.</p>
			</section>

			<section>
				<h2 className="mb-4 mt-10 text-2xl font-semibold text-white">9. User Content and Responsibility</h2>
				<p className="mb-4">You may provide content to train your AI assistant, including:</p>
				<ul className="mb-4 list-disc space-y-3 pl-6">
					<li>Website pages</li>
					<li>Documents</li>
					<li>Text data</li>
				</ul>
				<p className="mb-4">You retain ownership of your content.</p>
				<p className="mb-4">
					However, by uploading or providing content, you grant Witzo permission to process and analyze it to operate
					the service.
				</p>
				<p className="mb-8">You are responsible for ensuring that you have the right to upload and use this content.</p>
			</section>

			<section>
				<h2 className="mb-4 mt-10 text-2xl font-semibold text-white">10. AI-Generated Responses</h2>
				<p className="mb-4">
					Witzo uses artificial intelligence to generate responses based on the content you provide.
				</p>
				<p className="mb-4">AI-generated responses may contain inaccuracies or incomplete information.</p>
				<p className="mb-4">
					You are responsible for reviewing and validating information generated by the AI assistant before relying on
					it.
				</p>
				<p className="mb-8">Witzo does not guarantee the accuracy of AI-generated responses.</p>
			</section>

			<section>
				<h2 className="mb-4 mt-10 text-2xl font-semibold text-white">11. Data Storage and Security</h2>
				<p className="mb-4">
					Witzo processes and stores certain data required for the operation of the service, including:
				</p>
				<ul className="mb-4 list-disc space-y-3 pl-6">
					<li>Training data</li>
					<li>Chat conversations</li>
					<li>Usage analytics</li>
					<li>Lead information</li>
				</ul>
				<p className="mb-4">Security measures may include:</p>
				<ul className="mb-4 list-disc space-y-3 pl-6">
					<li>Security headers</li>
					<li>Request validation</li>
					<li>Input sanitization</li>
					<li>Access control</li>
				</ul>
				<p className="mb-8">
					While reasonable security measures are implemented, no system can guarantee absolute security.
				</p>
			</section>

			<section>
				<h2 className="mb-4 mt-10 text-2xl font-semibold text-white">12. Third-Party Services</h2>
				<p className="mb-4">Witzo may rely on third-party services such as:</p>
				<ul className="mb-4 list-disc space-y-3 pl-6">
					<li>Payment providers</li>
					<li>Cloud infrastructure</li>
					<li>AI model providers</li>
					<li>Analytics tools</li>
				</ul>
				<p className="mb-8">
					These services operate under their own terms and privacy policies. Witzo is not responsible for the behavior
					of third-party providers.
				</p>
			</section>

			<section>
				<h2 className="mb-4 mt-10 text-2xl font-semibold text-white">13. Intellectual Property</h2>
				<p className="mb-4">
					All intellectual property rights related to the Witzo platform, including software, design, branding, and
					technology, remain the property of Witzo.
				</p>
				<p className="mb-4">
					Users are granted a limited, non-exclusive license to use the platform according to these Terms.
				</p>
				<p className="mb-4">You may not:</p>
				<ul className="mb-8 list-disc space-y-3 pl-6">
					<li>Reverse engineer the software</li>
					<li>Copy or distribute the platform</li>
					<li>Modify or create derivative works without permission</li>
				</ul>
			</section>

			<section>
				<h2 className="mb-4 mt-10 text-2xl font-semibold text-white">14. Service Availability</h2>
				<p className="mb-4">Witzo aims to provide reliable service but does not guarantee uninterrupted operation.</p>
				<p className="mb-4">Service interruptions may occur due to:</p>
				<ul className="mb-4 list-disc space-y-3 pl-6">
					<li>Maintenance</li>
					<li>Technical issues</li>
					<li>Infrastructure failures</li>
					<li>Third-party outages</li>
				</ul>
				<p className="mb-8">Witzo is not liable for temporary downtime or service interruptions.</p>
			</section>

			<section>
				<h2 className="mb-4 mt-10 text-2xl font-semibold text-white">15. Limitation of Liability</h2>
				<p className="mb-4">To the maximum extent permitted by law, Witzo shall not be liable for:</p>
				<ul className="mb-4 list-disc space-y-3 pl-6">
					<li>Indirect or consequential damages</li>
					<li>Loss of profits</li>
					<li>Business interruptions</li>
					<li>Loss of data</li>
				</ul>
				<p className="mb-8">Your use of the platform is at your own risk.</p>
			</section>

			<section>
				<h2 className="mb-4 mt-10 text-2xl font-semibold text-white">16. Indemnification</h2>
				<p className="mb-4">
					You agree to indemnify and hold Witzo harmless from any claims, damages, or liabilities arising from:
				</p>
				<ul className="mb-8 list-disc space-y-3 pl-6">
					<li>Your use of the platform</li>
					<li>Content you provide</li>
					<li>Violations of these Terms</li>
				</ul>
			</section>

			<section>
				<h2 className="mb-4 mt-10 text-2xl font-semibold text-white">17. Account Suspension and Termination</h2>
				<p className="mb-4">Witzo may suspend or terminate your account if:</p>
				<ul className="mb-4 list-disc space-y-3 pl-6">
					<li>You violate these Terms</li>
					<li>Fraudulent activity is detected</li>
					<li>The platform is misused</li>
				</ul>
				<p className="mb-8">Termination may result in immediate loss of access to the service.</p>
			</section>

			<section>
				<h2 className="mb-4 mt-10 text-2xl font-semibold text-white">18. Changes to the Terms</h2>
				<p className="mb-8">
					Witzo reserves the right to update these Terms and Conditions at any time. Updated terms will become effective
					once published on the website. Continued use of the service after updates constitutes acceptance of the
					revised Terms.
				</p>
			</section>

			<section>
				<h2 className="mb-4 mt-10 text-2xl font-semibold text-white">19. Governing Law</h2>
				<p className="mb-8">
					These Terms shall be governed by and interpreted in accordance with the laws of the applicable jurisdiction
					where the company operating Witzo is registered.
				</p>
			</section>

			<section>
				<h2 className="mb-4 mt-10 text-2xl font-semibold text-white">20. Contact Information</h2>
				<p>
					For questions about these Terms and Conditions, you may contact the Witzo support team through the contact
					information available on the website.
				</p>
			</section>
		</LegalDocument>
	);
}
