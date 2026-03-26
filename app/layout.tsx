import LayoutShell from "@/components/Organisms/LayoutShell";
import { COOKIE_CONSENT_ACCEPTED, COOKIE_CONSENT_NAME } from "@/lib/cookieConsent";
import { AuthProvider } from "@/providers/AuthProvider";
import { CSRFProvider } from "@/providers/CSRFProvider";
import { QueryProvider } from "@/providers/QueryProvider";
import SmoothScrollWrapper from "@/providers/SmoothScrollWrapper";
import { User } from "@/types/auth";
import type { Metadata } from "next";
import { Manrope, Plus_Jakarta_Sans } from "next/font/google";
import { cookies } from "next/headers";
import Script from "next/script";
import { Toaster } from "sonner";
import "./globals.css";

const manrope = Manrope({
	subsets: ["latin"],
	weight: ["400", "500", "600", "700", "800"],
	variable: "--font-manrope",
	display: "swap",
});

const plusJakartaSans = Plus_Jakarta_Sans({
	subsets: ["latin"],
	weight: ["400", "500", "600", "700", "800"],
	variable: "--font-plus-jakarta-sans",
	display: "swap",
});

export const metadata: Metadata = {
	metadataBase: new URL("https://www.witzo.ai"),
	title: "Witzo AI",
	icons: {
		icon: "/favicon.png",
		shortcut: "/favicon.png",
	},
	verification: {
		google: "Tpbv4DQCT1-l5JQ-W-HeLjdsl9w6kfTmNcUQeRlDwrk",
	},
	description:
		"Witzo AI is an advanced platform offering intelligent solutions and tools to enhance productivity and streamline workflows.",
};

type InitialAuthState = {
	user: User | null;
	resolved: boolean;
};

async function getInitialAuthState(): Promise<InitialAuthState> {
	const backendBase = process.env.BACKEND_V1_API_ENDPOINT;
	if (!backendBase) {
		return { user: null, resolved: false };
	}

	const cookieStore = await cookies();
	const hasAuthCookies =
		Boolean(cookieStore.get("access_token")?.value) || Boolean(cookieStore.get("refresh_token")?.value);

	if (!hasAuthCookies) {
		return { user: null, resolved: true };
	}

	const cookieHeader = cookieStore
		.getAll()
		.map((entry) => `${entry.name}=${entry.value}`)
		.join("; ");

	try {
		const response = await fetch(`${backendBase}/auth/me`, {
			method: "GET",
			headers: {
				accept: "application/json",
				cookie: cookieHeader,
			},
			cache: "no-store",
		});

		if (response.status === 401) {
			return { user: null, resolved: true };
		}

		if (!response.ok) {
			return { user: null, resolved: false };
		}

		const payload = (await response.json()) as { user?: User | null };
		return {
			user: payload?.user ?? null,
			resolved: true,
		};
	} catch {
		return { user: null, resolved: false };
	}
}

export default async function RootLayout({
	children,
}: Readonly<{
	children: React.ReactNode;
}>) {
	const appEnv = (process.env.APP_ENV || process.env.NODE_ENV || "").trim().toLowerCase();
	const initialAuth = await getInitialAuthState();
	const cookieStore = await cookies();
	const cookieConsent = cookieStore.get(COOKIE_CONSENT_NAME)?.value ?? "";
	const canLoadTrackingScripts = cookieConsent === COOKIE_CONSENT_ACCEPTED;

	const clarityProjectId = appEnv === "prod" || appEnv === "production" ? "vquys5qk6f" : "vqv1dstp0c";

	return (
		<html lang="en" suppressHydrationWarning>
			<head>
				{canLoadTrackingScripts ? (
					<>
						{/* Google Analytics 4 */}
						<Script src="https://www.googletagmanager.com/gtag/js?id=G-963X2L9XWQ" strategy="afterInteractive" />
						<Script id="google-analytics" strategy="afterInteractive">
							{`
            window.dataLayer = window.dataLayer || [];
            function gtag(){dataLayer.push(arguments);}
            gtag('js', new Date());
            gtag('config', 'G-963X2L9XWQ');
          `}
						</Script>
						<Script id="microsoft-clarity" strategy="afterInteractive">
							{`
              (function(c,l,a,r,i,t,y){
                  c[a]=c[a]||function(){(c[a].q=c[a].q||[]).push(arguments)};
                  t=l.createElement(r);t.async=1;t.src="https://www.clarity.ms/tag/"+i;
                  y=l.getElementsByTagName(r)[0];y.parentNode.insertBefore(t,y);
              })(window, document, "clarity", "script", "${clarityProjectId}");
            `}
						</Script>
					</>
				) : null}
			</head>

			<body
				className={`${manrope.variable} ${plusJakartaSans.variable} antialiased xl:overflow-hidden`}
				suppressHydrationWarning
			>
				<Script
					src="https://api.witzo.ai/api/v1/embed/wk_3823d1bd61cf4ea9bbd8810091e0b494.js"
					strategy="afterInteractive"
				/>
				<QueryProvider>
					<CSRFProvider>
						<AuthProvider initialUser={initialAuth.user} initialAuthResolved={initialAuth.resolved}>
							<SmoothScrollWrapper>
								<Toaster position="top-center" richColors />
								<LayoutShell>{children}</LayoutShell>
							</SmoothScrollWrapper>
						</AuthProvider>
					</CSRFProvider>
				</QueryProvider>
			</body>
		</html>
	);
}
