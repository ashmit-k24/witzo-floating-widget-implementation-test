"use client";

import DashboardSidebar from "@/components/Organisms/Dashboard/DashboardSidebar";
import { DashboardProvider, useDashboard } from "@/providers/DashboardContext";
import { useAuth } from "@/providers/AuthProvider";
import { Menu } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { redirect } from "next/navigation";
import NavLogo from "@/public/assets/witzo-logo.svg";
import { useEffect, useState } from "react";
import { usePathname } from "next/navigation";

function DashboardLayoutInner({ children }: { children: React.ReactNode }) {
	const { user, isLoading } = useAuth();
	const { showSidebar, setShowSidebar } = useDashboard();
	const pathname = usePathname();
	const [isSidebarOpen, setIsSidebarOpen] = useState(false);

	// Sub-pages (embed, customize, data-sources) always need the sidebar visible
	useEffect(() => {
		if (pathname !== "/dashboard") {
			setShowSidebar(true);
		}
	}, [pathname, setShowSidebar]);

	if (isLoading) {
		return (
			<div className="flex items-center justify-center h-screen">
				<div className="animate-spin rounded-full h-12 w-12 border-t-2 border-b-2 border-blue-600"></div>
			</div>
		);
	}

	if (!user) {
		redirect("/");
	}

	// Wizard mode: no sidebar, full-width content
	if (!showSidebar) {
		return <div className="min-h-screen bg-gradient-to-br from-gray-50 to-gray-100">{children}</div>;
	}

	// Dashboard mode: sidebar + content
	return (
		<div className="flex h-screen overflow-hidden">
			<DashboardSidebar isOpen={isSidebarOpen} onClose={() => setIsSidebarOpen(false)} />
			<div className="flex-1 flex flex-col overflow-hidden md:pt-16">
				{/* Mobile header */}
				<div className="md:hidden flex items-center gap-3 px-4 py-3 border-b border-gray-200 bg-white">
					<button onClick={() => setIsSidebarOpen(true)} className="p-1.5 rounded-lg hover:bg-gray-100 text-gray-600">
						<Menu className="h-6 w-6" />
					</button>
					<Link href="/">
						<Image src={NavLogo} alt="Witzo" width={90} height={32} />
					</Link>
				</div>
				<main className="flex-1 overflow-y-auto bg-gradient-to-r from-light-purple/45 to-blue-500/10">{children}</main>
			</div>
		</div>
	);
}

export default function DashboardLayout({ children }: { children: React.ReactNode }) {
	return (
		<DashboardProvider>
			<DashboardLayoutInner>{children}</DashboardLayoutInner>
		</DashboardProvider>
	);
}
