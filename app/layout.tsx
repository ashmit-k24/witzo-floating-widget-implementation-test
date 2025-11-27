import SidebarForm from "@/components/Atoms/SidebarForm/SidebarForm";
import Footer from "@/components/Molecules/Footer/footer";
import Navbar from "@/components/Organisms/Navbar/Navbar";
import ScrollToTop from "@/provider/ScrollToTop";
import { QueryProvider } from "@/providers/QueryProvider";
import type { Metadata } from "next";
import { DM_Sans, Nunito } from "next/font/google";
import Script from "next/script";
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
				{/* ✅ Google Analytics 4 */}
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
				<div className="relative z-100">
					<witzo-voice-chat
						api-url="https://chat.witzo.ai/api/v1/webhook"
						agent-id="agent_4401k453f74dfp0a02hvfj3jfke7"
						primary-text={`Got questions about **Witzo?**
							 Ask me anything and I’ll provide you with the info you’re looking for. Let me know how I can assist you today: 

** What I Can Help With..**\n\n
- I want to know about your AI Agent Development services  
- Inform the sales team to reach out to me 
- What kind of custom AI solutions do you offer? 
- I want to visit the office  
- Is the company experienced with enterprise AI integrations?  

**Note:**
There’s much more I can answer — feel free to ask!`}
						bot-color="#7908FB"
						send-color="#7908FB"
						floating-btn="#7908FB"
						chat-voice-icon-color="#7908FB"
						voice-send-button="#7908FB"
            unique-id="addc449c-440f-4f10-9cc8-ae4348f0b8a5"
					/>

					<Script src="https://unpkg.com/@witzo-ai/chat-widget-embed" type="module" strategy="afterInteractive" />
				</div>
				<QueryProvider>
					<SidebarForm />
					{/* <SmoothScrollWrapper> */}
					<ScrollToTop />
					<Navbar />

					{children}
					<Footer />
					{/* </SmoothScrollWrapper> */}
				</QueryProvider>

				{/* ✅ Witzo Voice Chat Widget */}
			</body>
		</html>
	);
}
