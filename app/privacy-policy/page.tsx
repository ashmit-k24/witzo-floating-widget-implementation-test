import type { Metadata } from "next";

import LegalDocument from "@/components/Molecules/LegalDocument/LegalDocument";

export const metadata: Metadata = {
	title: "Privacy Policy | Witzo",
	description: "Read how Webomindapps and Witzo collect, use, store, and protect information.",
};

export default function PrivacyPolicyPage() {
	return (
		<LegalDocument title="Privacy Policy" lastUpdated="March 2026">
			<p>
				This Privacy Policy explains how Webomindapps Private Limited ("Webomindapps", "Witzo", "we", "our", or "us")
				collects, uses, stores, and protects information when you use the Witzo AI platform, website, and related
				services.
			</p>
			<p>
				Witzo is an AI chat agent platform that allows businesses to train an AI assistant using their website content
				and documents.
			</p>
			<p>By using Witzo, you agree to the collection and use of information in accordance with this Privacy Policy.</p>

			<section>
				<h2 className="mb-4 mt-10 text-2xl font-semibold text-white">1. Information We Collect</h2>
				<p className="mb-4">
					We may collect different types of information depending on how you interact with the platform.
				</p>

				<h3 className="mb-3 mt-6 text-xl font-semibold text-white">Account Information</h3>
				<p className="mb-4">When you create an account, we may collect:</p>
				<ul className="mb-8 list-disc space-y-3 pl-6">
					<li>Name</li>
					<li>Email address</li>
					<li>Company name (if provided)</li>
					<li>Login authentication information</li>
				</ul>

				<h3 className="mb-3 mt-6 text-xl font-semibold text-white">Billing Information</h3>
				<p className="mb-4">
					Payments for Witzo subscriptions are processed by Paddle, which acts as the Merchant of Record.
				</p>
				<p className="mb-4">When you purchase a subscription:</p>
				<ul className="mb-8 list-disc space-y-3 pl-6">
					<li>Payment information is collected and processed by Paddle.</li>
					<li>Witzo does not store full credit card details.</li>
					<li>Your bank statement may show the transaction as Paddle.</li>
				</ul>

				<h3 className="mb-3 mt-6 text-xl font-semibold text-white">Usage Data</h3>
				<p className="mb-4">When you use the Witzo platform, we may collect:</p>
				<ul className="mb-8 list-disc space-y-3 pl-6">
					<li>Chat interactions and conversations</li>
					<li>AI queries and generated responses</li>
					<li>Usage metrics and analytics</li>
					<li>Feature interaction data</li>
				</ul>
				<p className="mb-8">This information helps operate the platform and monitor service performance.</p>

				<h3 className="mb-3 mt-6 text-xl font-semibold text-white">Training Data</h3>
				<p className="mb-4">Witzo processes the content you provide to train your AI agent, including:</p>
				<ul className="mb-8 list-disc space-y-3 pl-6">
					<li>Website pages submitted through URL scraping</li>
					<li>Uploaded documents such as PDF, DOC, DOCX, CSV, XLS, XLSX, and TXT</li>
					<li>Knowledge sources used for AI responses</li>
				</ul>

				<h3 className="mb-3 mt-6 text-xl font-semibold text-white">Technical Data</h3>
				<p className="mb-4">We may automatically collect certain technical information such as:</p>
				<ul className="mb-8 list-disc space-y-3 pl-6">
					<li>IP address</li>
					<li>Browser type</li>
					<li>Device information</li>
					<li>Operating system</li>
					<li>Access time and activity logs</li>
				</ul>
			</section>

			<section>
				<h2 className="mb-4 mt-10 text-2xl font-semibold text-white">2. How We Use Information</h2>
				<p className="mb-4">We use the information collected to:</p>
				<ul className="mb-8 list-disc space-y-3 pl-6">
					<li>Provide and operate the Witzo platform</li>
					<li>Train and generate AI responses based on your data</li>
					<li>Manage user accounts and subscriptions</li>
					<li>Process payments through Paddle</li>
					<li>Monitor platform usage and limits</li>
					<li>Improve service performance and reliability</li>
					<li>Provide customer support</li>
					<li>Detect and prevent security threats or misuse</li>
				</ul>
			</section>

			<section>
				<h2 className="mb-4 mt-10 text-2xl font-semibold text-white">3. AI Processing of Data</h2>
				<p className="mb-4">Witzo uses artificial intelligence systems to generate responses during conversations.</p>
				<p className="mb-4">
					To generate responses, portions of your data or conversation content may be processed by third-party AI
					infrastructure providers.
				</p>
				<p className="mb-4">
					AI-generated responses are based on the content available in your Data Sources and may not always be accurate
					or complete.
				</p>
				<p className="mb-8">
					Users are responsible for reviewing and validating AI-generated information before relying on it.
				</p>
			</section>

			<section>
				<h2 className="mb-4 mt-10 text-2xl font-semibold text-white">4. Data Storage</h2>
				<p className="mb-4">Witzo stores certain information necessary for platform operation, including:</p>
				<ul className="mb-4 list-disc space-y-3 pl-6">
					<li>Knowledge sources used for training</li>
					<li>Chat conversations</li>
					<li>Usage analytics</li>
					<li>Lead information captured through the chatbot</li>
				</ul>
				<p className="mb-8">
					Data storage infrastructure may include cloud databases and hosting services. The specific storage location
					depends on the infrastructure used for deployment.
				</p>
			</section>

			<section>
				<h2 className="mb-4 mt-10 text-2xl font-semibold text-white">5. Data Sharing</h2>
				<p className="mb-4">Witzo does not sell personal data.</p>
				<p className="mb-4">
					However, information may be shared with trusted third-party providers that support the operation of the
					platform, such as:
				</p>
				<ul className="mb-4 list-disc space-y-3 pl-6">
					<li>Paddle - payment processing and billing</li>
					<li>Cloud infrastructure providers - hosting and storage</li>
					<li>AI model providers - response generation</li>
					<li>Analytics providers - system monitoring and usage analytics</li>
				</ul>
				<p className="mb-8">These providers process data only as necessary to operate the service.</p>
			</section>

			<section>
				<h2 className="mb-4 mt-10 text-2xl font-semibold text-white">6. Cookies and Tracking Technologies</h2>
				<p className="mb-4">Witzo may use cookies or similar technologies to:</p>
				<ul className="mb-4 list-disc space-y-3 pl-6">
					<li>Maintain login sessions</li>
					<li>Analyze platform usage</li>
					<li>Improve performance and reliability</li>
				</ul>
				<p className="mb-8">Users can control cookies through their browser settings.</p>
			</section>

			<section>
				<h2 className="mb-4 mt-10 text-2xl font-semibold text-white">7. Data Retention</h2>
				<p className="mb-4">
					We retain information for as long as necessary to provide the service and meet operational or legal
					requirements.
				</p>
				<p className="mb-4">This may include:</p>
				<ul className="mb-4 list-disc space-y-3 pl-6">
					<li>Account information</li>
					<li>Knowledge sources</li>
					<li>Chat conversations</li>
					<li>Lead records</li>
					<li>Usage analytics</li>
				</ul>
				<p className="mb-8">Users may delete certain data through the dashboard or by contacting support.</p>
			</section>

			<section>
				<h2 className="mb-4 mt-10 text-2xl font-semibold text-white">8. Data Security</h2>
				<p className="mb-4">Witzo implements security measures designed to protect data, including:</p>
				<ul className="mb-4 list-disc space-y-3 pl-6">
					<li>HTTPS encrypted connections</li>
					<li>Security headers</li>
					<li>Access control mechanisms</li>
					<li>Input validation and request verification</li>
				</ul>
				<p className="mb-8">
					While we take reasonable steps to protect data, no system can guarantee complete security.
				</p>
			</section>

			<section>
				<h2 className="mb-4 mt-10 text-2xl font-semibold text-white">9. Your Data Rights</h2>
				<p className="mb-4">
					Depending on your location, you may have rights regarding your personal data, including the right to:
				</p>
				<ul className="mb-4 list-disc space-y-3 pl-6">
					<li>Access your personal information</li>
					<li>Request correction of inaccurate data</li>
					<li>Request deletion of your data</li>
					<li>Request restriction of data processing</li>
				</ul>
				<p className="mb-8">Requests may be submitted through our support channels.</p>
			</section>

			<section>
				<h2 className="mb-4 mt-10 text-2xl font-semibold text-white">10. Third-Party Websites</h2>
				<p className="mb-8">
					The Witzo platform or website may contain links to third-party websites. We are not responsible for the
					privacy practices or content of those external sites.
				</p>
			</section>

			<section>
				<h2 className="mb-4 mt-10 text-2xl font-semibold text-white">11. Children&apos;s Privacy</h2>
				<p className="mb-4">Witzo services are not intended for individuals under the age of 18.</p>
				<p className="mb-4">We do not knowingly collect personal information from children.</p>
				<p className="mb-8">If we become aware that such information has been collected, it will be removed.</p>
			</section>

			<section>
				<h2 className="mb-4 mt-10 text-2xl font-semibold text-white">12. International Data Processing</h2>
				<p className="mb-8">
					Witzo may process and store data in different countries depending on the infrastructure used to operate the
					platform. By using the service, you consent to the transfer and processing of information across jurisdictions
					where necessary to provide the service.
				</p>
			</section>

			<section>
				<h2 className="mb-4 mt-10 text-2xl font-semibold text-white">13. Changes to This Privacy Policy</h2>
				<p className="mb-4">We may update this Privacy Policy from time to time.</p>
				<p className="mb-8">
					The updated version will be published on this page with the revised date. Continued use of the service after
					updates are published constitutes acceptance of the revised policy.
				</p>
			</section>

			<section>
				<h2 className="mb-4 mt-10 text-2xl font-semibold text-white">14. Contact Information</h2>
				<p className="mb-4">
					If you have questions about this Privacy Policy or how your information is handled, you may contact:
				</p>
				<p className="mb-4">Webomindapps Private Limited</p>
				<p className="mb-4">Operator of the Witzo AI Platform</p>
				<p>Support contact details are available on the Witzo website.</p>
			</section>
		</LegalDocument>
	);
}
