import type { Metadata } from "next";

import LegalDocument from "@/components/Molecules/LegalDocument/LegalDocument";

export const metadata: Metadata = {
	title: "Cookies Policy | Witzo",
	description: "Learn how Witzo uses cookies and how you can accept or reject them.",
};

export default function CookiesPolicyPage() {
	return (
		<LegalDocument title="Cookies Policy" lastUpdated="March 2026">
			<p>
				This Cookies Policy explains how Webomindapps Private Limited (Webomindapps, Witzo, we, our, or us) uses cookies
				and similar technologies when you use the Witzo website and platform.
			</p>
			<p>
				By continuing to use the service, you can choose to accept or reject non-essential cookies through the cookie
				consent banner shown on the website.
			</p>

			<section>
				<h2 className="mb-4 mt-10 text-2xl font-semibold text-black">1. What Are Cookies</h2>
				<p>
					Cookies are small text files stored on your browser or device when you visit a website. They help websites
					remember information about your session and preferences.
				</p>
			</section>

			<section>
				<h2 className="mb-4 mt-10 text-2xl font-semibold text-black">2. How We Use Cookies</h2>
				<p className="mb-4">We may use cookies for purposes such as:</p>
				<ul className="mb-8 list-disc space-y-3 pl-6">
					<li>Keeping you signed in and maintaining your session.</li>
					<li>Remembering product preferences and settings.</li>
					<li>Measuring site usage and performance to improve the experience.</li>
					<li>Monitoring reliability and troubleshooting issues.</li>
				</ul>
			</section>

			<section>
				<h2 className="mb-4 mt-10 text-2xl font-semibold text-black">3. Consent Choices</h2>
				<p className="mb-4">
					When you first visit the website, you can choose one of the following options in the cookie banner:
				</p>
				<ul className="mb-8 list-disc space-y-3 pl-6">
					<li>
						<strong>Accept</strong>: allows analytics/measurement cookies and enables related tracking scripts.
					</li>
					<li>
						<strong>Reject</strong>: keeps non-essential tracking disabled.
					</li>
				</ul>
				<p>Your choice is stored in a cookie so the banner does not keep appearing on every page load.</p>
			</section>

			<section>
				<h2 className="mb-4 mt-10 text-2xl font-semibold text-black">4. Third-Party Cookies</h2>
				<p>
					Some cookies may be set by trusted third-party services we use for analytics and monitoring. These providers
					process data under their own policies.
				</p>
			</section>

			<section>
				<h2 className="mb-4 mt-10 text-2xl font-semibold text-black">5. Managing Cookies</h2>
				<p className="mb-4">
					You can control or delete cookies through your browser settings at any time. Please note that disabling some
					cookies may affect certain website features.
				</p>
				<p>If you clear browser cookies, your cookie preferences may reset and the consent banner may appear again.</p>
			</section>

			<section>
				<h2 className="mb-4 mt-10 text-2xl font-semibold text-black">6. Changes to This Policy</h2>
				<p>
					We may update this Cookies Policy from time to time. The latest version will always be available on this page,
					along with the revised date.
				</p>
			</section>
		</LegalDocument>
	);
}
