import LayoutShell from "@/components/Organisms/LayoutShell";
import { AuthProvider } from "@/providers/AuthProvider";
import { CSRFProvider } from "@/providers/CSRFProvider";
import { QueryProvider } from "@/providers/QueryProvider";
import type { Metadata } from "next";
import { DM_Sans, Nunito } from "next/font/google";
import Script from "next/script";
import { Toaster } from "sonner";
import "./globals.css";

const nunito = Nunito({
	subsets: ["latin"],
	weight: ["200", "300", "400", "500", "600", "700", "800", "900"],
	variable: "--font-nunito",
});

const dmSans = DM_Sans({
	subsets: ["latin"],
	weight: ["400", "500", "700", "900"],
	variable: "--font-dm-sans",
});

export const metadata: Metadata = {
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

export default function RootLayout({
	children,
}: Readonly<{
	children: React.ReactNode;
}>) {
	return (
		<html lang="en">
			<head>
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
			</head>

			<body
				cz-shortcut-listen="true"
				className={`${nunito.className} ${dmSans.className} antialiased xl:overflow-hidden`}
			>
				<QueryProvider>
					<CSRFProvider>
						<AuthProvider>
							<Toaster position="top-center" richColors />
							<LayoutShell>{children}</LayoutShell>
						</AuthProvider>
					</CSRFProvider>
				</QueryProvider>
			</body>
		</html>
	);
}
