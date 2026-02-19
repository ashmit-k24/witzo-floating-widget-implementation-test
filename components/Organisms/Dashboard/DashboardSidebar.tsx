"use client";

import { usePathname } from "next/navigation";
import Link from "next/link";
import { useAuth } from "@/providers/AuthProvider";
import { cn } from "@/lib/utils";
import { LogOut, ChevronLeft, ChevronRight } from "lucide-react";
import Image from "next/image";
import { useState } from "react";
import { UserSparkIcon } from "@/public/assets/svg/UserSparkIcon";
import { IMAGE_URLS } from "@/constants/images.constants";

const navItems = [
	{ label: "Overview", href: "/dashboard", icon: UserSparkIcon },
	{ label: "Data Sources", href: "/dashboard/data-sources", icon: UserSparkIcon },
	{ label: "Customize Widget", href: "/dashboard/customize", icon: UserSparkIcon },
	{ label: "Embed Code", href: "/dashboard/embed", icon: UserSparkIcon },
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

			{/* Desktop Full-width Header */}
			<header
				className="hidden md:flex items-center fixed top-0 left-0 h-16 bg-white border-b w-full border-gray-200 z-[60] justify-start px-4 transition-all duration-300
"
			>
				<div className="flex items-center gap-8">
					<Image src={IMAGE_URLS.WITZO_BLACK_EYES} alt="Witzo" width={42} height={42} />
					{user && (
						<p className="text-[16px] font-semibold text-gray-900 translate-y-2">{`/ ${user.name || user.email || "User name"}'s Workspace`}</p>
					)}
				</div>
			</header>

			{/* Sidebar */}
			<aside
				className={cn(
					"fixed md:relative z-50 h-full bg-white border-r border-gray-200 flex flex-col transition-all duration-300 shadow-sm",
					// Mobile: slide in/out
					"md:translate-x-0 md:mt-16 md:h-[calc(100%-64px)]",
					isOpen ? "translate-x-0" : "-translate-x-full",
					// Desktop: collapsed or expanded
					isCollapsed ? "md:w-[68px]" : "md:w-[260px]",
					"w-[260px]",
				)}
			>
				{/* Logo + Collapse toggle */}
				{/* Logo + Collapse toggle */}
				<div className="flex items-center px-4 pt-2 justify-end">
					<button
						onClick={() => {
							if (window.innerWidth < 768) {
								onClose();
							} else {
								setIsCollapsed(!isCollapsed);
							}
						}}
						className="p-1.5 cursor-pointer rounded-lg hover:bg-gray-100 text-gray-500 transition-colors"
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
										? "bg-[#F9F0FF] border border-[#E1BCF9]"
										: "text-gray-600 hover:bg-gray-50 hover:text-gray-900",
								)}
							>
								<Icon className={cn("h-5 w-5 flex-shrink-0", active ? "text-purple-700" : "text-gray-400")} />
								{!isCollapsed && <span>{item.label}</span>}
							</Link>
						);
					})}
				</nav>

				{/* User section */}
				<div className="border-t border-gray-200 p-3">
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
