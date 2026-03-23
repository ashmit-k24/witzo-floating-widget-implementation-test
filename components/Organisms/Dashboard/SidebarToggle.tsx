"use client";

import { useDashboard } from "@/providers/DashboardContext";
import { PanelLeft, PanelRight } from "lucide-react";

export default function SidebarToggle({ className }: { className?: string }) {
	const { isCollapsed, toggleSidebar } = useDashboard();

	return (
		<div className={`flex items-center justify-start md:relative ${className}`}>
			<button
				onClick={toggleSidebar}
				className="cursor-pointer rounded-full p-1 text-black transition-colors dark:border-white/10 dark:bg-transparent dark:text-white"
			>
				{isCollapsed ? (
					<PanelRight strokeWidth={1} className="h-6 w-6" />
				) : (
					<PanelLeft strokeWidth={1} className="h-6 w-6" />
				)}
			</button>
		</div>
	);
}
