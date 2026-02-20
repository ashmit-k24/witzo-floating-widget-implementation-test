"use client";

import { usePathname } from "next/navigation";
import Link from "next/link";
import { useAuth } from "@/providers/AuthProvider";
import { useUsage } from "@/providers/usage";
import { cn } from "@/lib/utils";
import {
	ChevronLeft,
	ChevronRight,
	Database,
	SquareCode,
	House,
	LogOut as LogOutIcon,
	MessageSquareText,
	SlidersHorizontal,
	Users,
} from "lucide-react";
import Image from "next/image";
import { useState } from "react";
import { IMAGE_URLS } from "@/constants/images.constants";
import { getUsernameFromEmail } from "@/utils/getUsernameFromEmail";

const navItems = [
	{ label: "Overview", href: "/dashboard", icon: <House size={20} strokeWidth={1} /> },
	{ label: "Data Sources", href: "/dashboard/data-sources", icon: <Database size={20} strokeWidth={1} /> },
	{ label: "Chat History", href: "/dashboard/chat-history", icon: <MessageSquareText size={20} strokeWidth={1} /> },
	{ label: "Leads", href: "/dashboard/leads", icon: <Users size={20} strokeWidth={1} /> },
	{ label: "Customize Widget", href: "/dashboard/customize", icon: <SlidersHorizontal size={20} strokeWidth={1} /> },
	{ label: "Embed Code", href: "/dashboard/embed", icon: <SquareCode size={20} strokeWidth={1} /> },
];

interface DashboardSidebarProps {
	isOpen: boolean;
	onClose: () => void;
}

export default function DashboardSidebar({ isOpen, onClose }: DashboardSidebarProps) {
	const pathname = usePathname();
	const { user, logout } = useAuth();
	const { data: usage } = useUsage();
	const [isCollapsed, setIsCollapsed] = useState(false);
	const [isProfileOpen, setIsProfileOpen] = useState(false);
	const planLabel = usage?.planType === "basic" ? "Basic" : "Free";

	const isActive = (href: string) => {
		if (href === "/dashboard") return pathname === "/dashboard";
		return pathname.startsWith(href);
	};

	return (
		<>
			{/* Mobile overlay */}
			{isOpen && <div className="fixed inset-0 bg-black/50 z-40 md:hidden" onClick={onClose} />}

			{/* Desktop Full-width Header */}
			<header className="hidden md:flex items-center fixed top-0 left-0 h-16 bg-white border-b w-full border-gray-200 z-[40] justify-between px-6 transition-all duration-300">
				<div className="flex items-center gap-8">
					<Image src={IMAGE_URLS.WITZO_BLACK_EYES} alt="Witzo" width={42} height={42} />
					{user && (
						<p className="text-[16px] font-semibold text-gray-900 translate-y-2">{`/ ${getUsernameFromEmail(user.email)}'s Workspace`}</p>
					)}
				</div>

				{/* Header Actions */}
				<div className="flex items-center gap-4 relative">
					<div className="relative">
						<button
							onClick={() => setIsProfileOpen(!isProfileOpen)}
							className="w-10 mr-2 cursor-pointer h-10 rounded-full bg-purple-100 flex items-center justify-center text-purple-600 hover:bg-purple-200 transition-colors border-2 border-purple-500 font-bold"
						>
							{user?.email?.[0].toUpperCase()}
						</button>

						{isProfileOpen && (
							<>
								<div className="fixed inset-0 z-10" onClick={() => setIsProfileOpen(false)} />
								<div className="absolute right-0 mt-2 w-64 bg-white border border-gray-200 rounded-2xl shadow-xl z-20 overflow-hidden font-nunito animate-in fade-in zoom-in duration-200 origin-top-right">
									{/* User Info */}
									<div className="pt-4 px-4 border-b border-gray-100 flex items-center justify-between">
										<div className="space-y-0">
											<p className="text-sm text-gray-500 leading-[1]">Hello !</p>
											<p className="font-bold text-gray-900 truncate max-w-[140px] leading-[1]">
												{getUsernameFromEmail(user?.email)}
											</p>
										</div>
										<span className="px-3 py-1 bg-light-purple text-purple-900 text-xs font-bold rounded-full border border-dark-purple">
											{planLabel}
										</span>
									</div>

									{/* Dropdown Items */}
									<div className="p-2">
										<button
											onClick={() => {
												logout();
												setIsProfileOpen(false);
											}}
											className="w-full cursor-pointer flex items-center gap-3 px-3 py-2.5 text-sm font-semibold text-gray-700 hover:bg-gray-50 rounded-xl transition-colors text-left group"
										>
											<LogOutIcon className="h-5 w-5 text-gray-400 group-hover:text-gray-900" />
											Logout
										</button>
									</div>
								</div>
							</>
						)}
					</div>
				</div>
			</header>

			{/* Sidebar */}
			<aside
				className={cn(
					"fixed md:relative z-[30] h-full bg-white border-r border-gray-200 flex flex-col transition-all duration-300",
					// Mobile: slide in/out
					"md:translate-x-0 md:mt-6.5 md:h-[calc(100%-64px)]",
					isOpen ? "translate-x-0" : "-translate-x-full",
					// Desktop: collapsed or expanded
					isCollapsed ? "md:w-[68px]" : "md:w-[260px]",
					"w-[260px]",
				)}
			>
				{/* Logo + Collapse toggle */}
				{/* Logo + Collapse toggle */}
				<div className="flex items-center px-4 pt-2 justify-end absolute top-1/2 left-[50%] -translate-x-1/2 -translate-y-1/2 md:relative md:top-[45%] md:left-[30px] md:translate-x-0 md:translate-y-0">
					<button
						onClick={() => {
							if (window.innerWidth < 768) {
								onClose();
							} else {
								setIsCollapsed(!isCollapsed);
							}
						}}
						className="p-1 cursor-pointer rounded-full border border-blue-800 bg-white text-blue-800 transition-colors"
					>
						{isCollapsed ? (
							<ChevronRight className="h-5 w-5" strokeWidth={2.5} />
						) : (
							<ChevronLeft className="h-5 w-5" strokeWidth={2.5} />
						)}
					</button>
				</div>

				{/* Navigation */}
				<nav className="flex-1 py-4 px-3 space-y-1 overflow-y-auto">
					{navItems.map((item) => {
						const active = isActive(item.href);

						return (
							<Link
								key={item.href}
								href={item.href}
								onClick={() => {
									if (window.innerWidth < 768) onClose();
								}}
								className={cn(
									"relative flex items-center gap-4 px-3 py-3 rounded-lg text-[14px]  font-regular transition-colors before:absolute before:left-[-12px] before:top-1/2 before:-translate-y-1/2 before:w-1 before:h-12 before:rounded-r-md before:transition-colors",
									active
										? "bg-[#3168e3] text-white before:bg-[#3168E4]"
										: "text-black hover:bg-[#3168e3] hover:text-white before:bg-transparent",
								)}
							>
								{typeof item.icon === "string" ? (
									<Image
										src={item.icon}
										alt={item.label}
										width={16}
										className={`transition-all  duration-300 ${active ? "" : "grayscale-100 brightness-0"}`}
										height={16}
									/>
								) : (
									item.icon
								)}
								{!isCollapsed && <span>{item.label}</span>}
							</Link>
						);
					})}
				</nav>

				<div className="border-t border-gray-200 p-3">
					<div
						className={cn(
							"rounded-xl border border-[#E1BCF9] bg-[#F9F0FF] px-3 py-2",
							isCollapsed && "px-2 py-2 text-center",
						)}
					>
						{isCollapsed ? (
							<p className="text-[11px] font-semibold text-purple-800">{usage?.conversationsRemaining ?? "-"}</p>
						) : (
							<>
								<p className="text-[14px] text-purple-700">Conversations left</p>
								<p className="text-md font-semibold text-purple-900">
									{usage?.conversationsRemaining ?? "-"} / {usage?.conversationsLimit ?? "-"}
								</p>
							</>
						)}
					</div>
				</div>
			</aside>
		</>
	);
}
