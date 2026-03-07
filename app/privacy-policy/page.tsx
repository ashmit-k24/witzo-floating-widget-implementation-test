import type { Metadata } from "next";

import LegalDocument from "@/components/Molecules/LegalDocument/LegalDocument";

export const metadata: Metadata = {
	title: "Privacy Policy | Witzo",
	description: "Read how Witzo collects, uses, stores, and protects your information.",
};

export default function PrivacyPolicyPage() {
	return (
		<LegalDocument title="Privacy Policy" lastUpdated="March 2026">
			<p>
				This Privacy Policy explains how Witzo collects, uses, stores, and protects your information when you use our
				platform and services.
			</p>
			<p>By using Witzo, you agree to the collection and use of information in accordance with this Privacy Policy.</p>

			<section>
				<h2 className="mb-4 mt-10 text-2xl font-semibold text-white">1. Information We Collect</h2>
				<p className="mb-4">Witzo may collect the following types of information.</p>

				<h3 className="mb-3 mt-6 text-xl font-semibold text-white">Account Information</h3>
				<p className="mb-4">When you create an account, we may collect:</p>
				<ul className="mb-8 list-disc space-y-3 pl-6">
					<li>Name</li>
					<li>Email address</li>
					<li>Company name (if provided)</li>
					<li>Login authentication data</li>
				</ul>

				<h3 className="mb-3 mt-6 text-xl font-semibold text-white">Billing Information</h3>
				<p className="mb-4">
					When purchasing a paid plan, payment details are processed by our payment provider such as Stripe.
				</p>
				<p className="mb-8">
					Witzo does not store full credit card information. Payment processing is handled securely by the payment
					provider.
				</p>

				<h3 className="mb-3 mt-6 text-xl font-semibold text-white">Usage Data</h3>
				<p className="mb-4">When you use the platform, we may collect:</p>
				<ul className="mb-8 list-disc space-y-3 pl-6">
					<li>Chat interactions and conversations</li>
					<li>AI assistant queries and responses</li>
					<li>Usage statistics and analytics</li>
					<li>Feature usage information</li>
				</ul>

				<h3 className="mb-3 mt-6 text-xl font-semibold text-white">Training Data</h3>
				<p className="mb-4">When you train your AI assistant, we may collect and process:</p>
				<ul className="mb-8 list-disc space-y-3 pl-6">
					<li>Website content submitted for scraping</li>
					<li>Uploaded documents such as PDF, DOC, TXT, CSV, XLS, XLSX</li>
					<li>Knowledge base content used for AI responses</li>
				</ul>

				<h3 className="mb-3 mt-6 text-xl font-semibold text-white">Device and Technical Information</h3>
				<p className="mb-4">We may collect technical information including:</p>
				<ul className="mb-8 list-disc space-y-3 pl-6">
					<li>IP address</li>
					<li>Browser type</li>
					<li>Device type</li>
					<li>Operating system</li>
					<li>Access time and usage logs</li>
				</ul>
			</section>

			<section>
				<h2 className="mb-4 mt-10 text-2xl font-semibold text-white">2. How We Use Your Information</h2>
				<p className="mb-4">We use the information collected to:</p>
				<ul className="mb-8 list-disc space-y-3 pl-6">
					<li>Provide and operate the Witzo platform</li>
					<li>Train and generate AI responses based on your data</li>
					<li>Process payments and manage subscriptions</li>
					<li>Improve product functionality and performance</li>
					<li>Provide customer support</li>
					<li>Monitor usage limits and service performance</li>
					<li>Detect security issues and prevent abuse</li>
				</ul>
			</section>

			<section>
				<h2 className="mb-4 mt-10 text-2xl font-semibold text-white">3. AI Processing of Data</h2>
				<p className="mb-4">Witzo processes user-provided data to generate AI responses.</p>
				<p className="mb-4">
					This may involve sending content to third-party AI infrastructure providers to generate responses.
				</p>
				<p className="mb-4">
					AI responses are generated based on the content provided by the user and may not always be accurate.
				</p>
				<p className="mb-8">Users are responsible for reviewing AI-generated responses before relying on them.</p>
			</section>

			<section>
				<h2 className="mb-4 mt-10 text-2xl font-semibold text-white">4. Data Storage</h2>
				<p className="mb-4">Data processed by Witzo may include:</p>
				<ul className="mb-4 list-disc space-y-3 pl-6">
					<li>Knowledge sources</li>
					<li>Chat conversations</li>
					<li>Lead information captured through the chatbot</li>
					<li>Usage analytics</li>
				</ul>
				<p className="mb-4">Data may be stored in cloud infrastructure and databases configured for the platform.</p>
				<p className="mb-8">
					The storage location depends on the infrastructure provider used by the Witzo deployment environment.
				</p>
			</section>

			<section>
				<h2 className="mb-4 mt-10 text-2xl font-semibold text-white">5. Data Security</h2>
				<p className="mb-4">Witzo implements security measures designed to protect user data, including:</p>
				<ul className="mb-4 list-disc space-y-3 pl-6">
					<li>Secure HTTPS connections</li>
					<li>Security headers</li>
					<li>Access controls</li>
					<li>Request validation</li>
					<li>Input sanitization</li>
				</ul>
				<p className="mb-8">While reasonable measures are implemented, no system can guarantee absolute security.</p>
			</section>

			<section>
				<h2 className="mb-4 mt-10 text-2xl font-semibold text-white">6. Data Sharing</h2>
				<p className="mb-4">Witzo does not sell user data.</p>
				<p className="mb-4">
					However, information may be shared with trusted third-party providers that help operate the service,
					including:
				</p>
				<ul className="mb-4 list-disc space-y-3 pl-6">
					<li>Payment processors</li>
					<li>Cloud infrastructure providers</li>
					<li>AI model providers</li>
					<li>Analytics tools</li>
				</ul>
				<p className="mb-8">These providers process data only as necessary to operate the platform.</p>
			</section>

			<section>
				<h2 className="mb-4 mt-10 text-2xl font-semibold text-white">7. Cookies and Tracking Technologies</h2>
				<p className="mb-4">Witzo may use cookies or similar technologies to:</p>
				<ul className="mb-4 list-disc space-y-3 pl-6">
					<li>Maintain user sessions</li>
					<li>Analyze platform usage</li>
					<li>Improve system performance</li>
				</ul>
				<p className="mb-8">Users can control cookie behavior through browser settings.</p>
			</section>

			<section>
				<h2 className="mb-4 mt-10 text-2xl font-semibold text-white">8. Data Retention</h2>
				<p className="mb-4">Witzo retains data for as long as necessary to operate the service.</p>
				<p className="mb-4">This may include:</p>
				<ul className="mb-4 list-disc space-y-3 pl-6">
					<li>Account information</li>
					<li>Knowledge sources</li>
					<li>Chat conversations</li>
					<li>Lead records</li>
				</ul>
				<p className="mb-8">Users may delete certain data through the dashboard or by contacting support.</p>
			</section>

			<section>
				<h2 className="mb-4 mt-10 text-2xl font-semibold text-white">9. Your Rights</h2>
				<p className="mb-4">Depending on your location, you may have the right to:</p>
				<ul className="mb-4 list-disc space-y-3 pl-6">
					<li>Access your personal data</li>
					<li>Request correction of inaccurate data</li>
					<li>Request deletion of your data</li>
					<li>Request restriction of processing</li>
				</ul>
				<p className="mb-8">To exercise these rights, you may contact Witzo support.</p>
			</section>

			<section>
				<h2 className="mb-4 mt-10 text-2xl font-semibold text-white">10. Third-Party Links</h2>
				<p className="mb-4">The Witzo platform or website may contain links to third-party websites.</p>
				<p className="mb-4">Witzo is not responsible for the privacy practices of external websites.</p>
				<p className="mb-8">Users should review the privacy policies of those websites separately.</p>
			</section>

			<section>
				<h2 className="mb-4 mt-10 text-2xl font-semibold text-white">11. Changes to This Privacy Policy</h2>
				<p className="mb-4">Witzo may update this Privacy Policy from time to time.</p>
				<p className="mb-4">Changes will become effective once the updated policy is published on this page.</p>
				<p className="mb-8">Users are encouraged to review this policy periodically.</p>
			</section>

			<section>
				<h2 className="mb-4 mt-10 text-2xl font-semibold text-white">12. Contact Information</h2>
				<p>
					If you have questions about this Privacy Policy or how your data is handled, you may contact the Witzo support
					team through the contact information available on the website.
				</p>
			</section>
		</LegalDocument>
	);
}
