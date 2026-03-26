"use client";

import { usePathname } from "next/navigation";
import Navbar from "@/components/Organisms/Navbar/Navbar";
import Footer from "@/components/Molecules/Footer/footer";
import CookieConsentBanner from "@/components/Molecules/CookieConsentBanner/CookieConsentBanner";
// import SidebarForm from "@/components/Atoms/SidebarForm/SidebarForm";
import ScrollToTop from "@/providers/ScrollToTop";

export default function LayoutShell({ children }: { children: React.ReactNode }) {
	const pathname = usePathname();
	const isDashboard = pathname.startsWith("/dashboard");
	const isHelp = pathname.startsWith("/help");
	const isAuthPage =
		pathname === "/login" ||
		pathname === "/signup" ||
		pathname === "/forgot-password" ||
		pathname === "/reset-password";

	if (isDashboard || isHelp || isAuthPage) {
		return <>{children}</>;
	}

	return (
		<>
			{/* <SidebarForm /> */}
			<ScrollToTop />
			<Navbar />
			{children}
			<Footer />
			<CookieConsentBanner />
		</>
	);
}
