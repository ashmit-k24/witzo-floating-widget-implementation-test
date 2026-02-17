"use client";

import { usePathname } from "next/navigation";
import Link from "next/link";
import { useAuth } from "@/providers/AuthProvider";
import { cn } from "@/lib/utils";
import { LayoutDashboard, Database, Palette, Code, LogOut, ChevronLeft, ChevronRight } from "lucide-react";
import Image from "next/image";
import NavLogo from "@/public/assets/witzo-logo.svg";
import { useState } from "react";

const navItems = [
	{ label: "Overview", href: "/dashboard", icon: LayoutDashboard },
	{ label: "Data Sources", href: "/dashboard/data-sources", icon: Database },
	{ label: "Customize Widget", href: "/dashboard/customize", icon: Palette },
	{ label: "Embed Code", href: "/dashboard/embed", icon: Code },
];

interface DashboardSidebarProps {
	isOpen: boolean;
	onClose: () => void;
}

export default function DashboardSidebar({ isOpen, onClose }: DashboardSidebarProps) {
	const pathname = usePathname();
	const { user, logout } = useAuth();
	const [isCollapsed, setIsCollapsed] = useState(false);

	const isActive = (href: string) => {
		if (href === "/dashboard") return pathname === "/dashboard";
		return pathname.startsWith(href);
	};

	return (
		<>
			{/* Mobile overlay */}
			{isOpen && <div className="fixed inset-0 bg-black/50 z-40 md:hidden" onClick={onClose} />}

			{/* Sidebar */}
			<aside
				className={cn(
					"fixed md:relative z-50 h-full bg-white border-r border-gray-200 flex flex-col transition-all duration-300",
					// Mobile: slide in/out
					"md:translate-x-0",
					isOpen ? "translate-x-0" : "-translate-x-full",
					// Desktop: collapsed or expanded
					isCollapsed ? "md:w-[68px]" : "md:w-[260px]",
					"w-[260px]",
				)}
			>
				{/* Logo + Collapse toggle */}
				<div className="flex items-center justify-between px-4 py-5 border-b border-gray-200">
					{!isCollapsed && (
						<Link href="/" className="flex items-center">
							<Image src={NavLogo} alt="Witzo" width={110} height={40} />
						</Link>
					)}
					<button
						onClick={() => {
							if (window.innerWidth < 768) {
								onClose();
							} else {
								setIsCollapsed(!isCollapsed);
							}
						}}
						className="p-1.5 rounded-lg hover:bg-gray-100 text-gray-500 transition-colors"
					>
						{isCollapsed ? <ChevronRight className="h-5 w-5" /> : <ChevronLeft className="h-5 w-5" />}
					</button>
				</div>

				{/* Navigation */}
				<nav className="flex-1 py-4 px-3 space-y-1 overflow-y-auto">
					{navItems.map((item) => {
						const Icon = item.icon;
						const active = isActive(item.href);

						return (
							<Link
								key={item.href}
								href={item.href}
								onClick={() => {
									if (window.innerWidth < 768) onClose();
								}}
								className={cn(
									"flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm font-medium transition-colors",
									active
										? "bg-gradient-to-r from-blue-50 to-purple-50 text-blue-700 border border-blue-200"
										: "text-gray-600 hover:bg-gray-50 hover:text-gray-900",
								)}
							>
								<Icon className={cn("h-5 w-5 flex-shrink-0", active ? "text-blue-600" : "text-gray-400")} />
								{!isCollapsed && <span>{item.label}</span>}
							</Link>
						);
					})}
				</nav>

				{/* User section */}
				<div className="border-t border-gray-200 p-3">
					{!isCollapsed && user && (
						<div className="px-3 py-2 mb-2">
							<p className="text-sm font-medium text-gray-900 truncate">{user.name || "User"}</p>
							<p className="text-xs text-gray-500 truncate">{user.email}</p>
						</div>
					)}
					<button
						onClick={logout}
						className={cn(
							"flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm font-medium text-gray-600 hover:bg-red-50 hover:text-red-600 transition-colors w-full",
							isCollapsed && "justify-center",
						)}
					>
						<LogOut className="h-5 w-5 flex-shrink-0" />
						{!isCollapsed && <span>Logout</span>}
					</button>
				</div>
			</aside>
		</>
	);
}
