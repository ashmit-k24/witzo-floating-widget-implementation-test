import Footer from "@/components/Molecules/Footer/footer";
import Navbar from "@/components/Organisms/Navbar/Navbar";
import ScrollToTop from "@/provider/ScrollToTop";
import SmoothScrollWrapper from "@/provider/SmoothScrollWrapper";
import { QueryProvider } from "@/providers/QueryProvider";
import type { Metadata } from "next";
import { DM_Sans, Nunito } from "next/font/google";
import "./globals.css";
import SidebarForm from "@/components/Atoms/SidebarForm/SidebarForm";
import ScrollLockSync from "@/providers/ScrollLockSync";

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
			<body
				cz-shortcut-listen="true"
				className={`${nunito.className} ${dmSans.className} antialiased xl:overflow-hidden`}
			>
				<QueryProvider>
					<SidebarForm />
					<ScrollLockSync />
					<SmoothScrollWrapper>
						<ScrollToTop />
						<Navbar />

						{children}
						<Footer />
						{/* <WitzoVoice /> */}
					</SmoothScrollWrapper>
				</QueryProvider>
				{/* <Script src="https://unpkg.com/@witzo-ai/chat-widget-embed@0.0.10/dist/index.js" strategy="afterInteractive" /> */}
			</body>
		</html>
	);
}
