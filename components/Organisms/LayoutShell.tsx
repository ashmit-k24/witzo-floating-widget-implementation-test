"use client";

import { usePathname } from "next/navigation";
import Navbar from "@/components/Organisms/Navbar/Navbar";
import Footer from "@/components/Molecules/Footer/footer";
import SidebarForm from "@/components/Atoms/SidebarForm/SidebarForm";
import ScrollToTop from "@/providers/ScrollToTop";

export default function LayoutShell({ children }: { children: React.ReactNode }) {
	const pathname = usePathname();
	const isDashboard = pathname.startsWith("/dashboard");

	if (isDashboard) {
		return <>{children}</>;
	}

	return (
		<>
			<SidebarForm />
			<ScrollToTop />
			<Navbar />
			{children}
			<Footer />
		</>
	);
}
