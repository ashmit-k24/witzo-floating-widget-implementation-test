"use client";

import { IMAGE_URLS } from "@/constants/images.constants";
import { cn } from "@/lib/utils";
import { useDashboard } from "@/providers/DashboardContext";
import { useAuth } from "@/providers/AuthProvider";
import { useUsage } from "@/providers/usage";
import {
	Bot,
	ChevronRight,
	CreditCard,
	Database,
	FileText,
	House,
	Lightbulb,
	MessageSquare,
	MessageSquareText,
	Settings,
	Settings2,
	SlidersHorizontal,
	SquareCode,
	ThumbsUp,
	Users,
	Wallet,
	Webhook,
	LogOut as LogOutIcon,
	UserPlus,
} from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { useEffect, useState } from "react";
import { getUsernameFromEmail } from "@/utils/getUsernameFromEmail";
import { Tooltip } from "react-tooltip";
import "react-tooltip/dist/react-tooltip.css";

const navGroups = [
	{
		id: "conversations",
		label: "Conversations",
		railLabel: "Chats",
		icon: <MessageSquare size={18} strokeWidth={1.5} />,
		items: [
			{ label: "Overview", href: "/dashboard", icon: <House size={15} strokeWidth={1.5} /> },
			{
				label: "Chat History",
				href: "/dashboard/chat-history",
				icon: <MessageSquareText size={15} strokeWidth={1.5} />,
			},
			{ label: "Leads", href: "/dashboard/leads", icon: <Users size={15} strokeWidth={1.5} /> },
		],
	},
	{
		id: "ai-agent",
		label: "AI Agent",
		railLabel: "Agent",
		icon: <Bot size={18} strokeWidth={1.5} />,
		items: [
			{ label: "Data Sources", href: "/dashboard/data-sources", icon: <Database size={15} strokeWidth={1.5} /> },
			{
				label: "Customize Widget",
				href: "/dashboard/customize",
				icon: <SlidersHorizontal size={15} strokeWidth={1.5} />,
			},
			{ label: "Embed Code", href: "/dashboard/embed", icon: <SquareCode size={15} strokeWidth={1.5} /> },
			{ label: "Lead Webhook", href: "/dashboard/lead-webhook", icon: <Webhook size={15} strokeWidth={1.5} /> },
			{ label: "System Message", href: "/dashboard/system-message", icon: <Lightbulb size={15} strokeWidth={1.5} /> },
		],
	},
	{
		id: "billing",
		label: "Billing",
		railLabel: "Billing",
		icon: <Wallet size={18} strokeWidth={1.5} />,
		items: [
			{ label: "Subscription", href: "/dashboard/subscription", icon: <CreditCard size={15} strokeWidth={1.5} /> },
			{ label: "Invoices", href: "/dashboard/invoices", icon: <FileText size={15} strokeWidth={1.5} /> },
		],
	},
	{
		id: "Settings",
		label: "Settings",
		railLabel: "Settings",
		icon: <Settings size={18} strokeWidth={1.5} />,
		items: [
			{ label: "Overview", href: "/dashboard/settings", icon: <CreditCard size={15} strokeWidth={1.5} /> },
			{ label: "Members", href: "#", icon: <Users size={15} strokeWidth={1.5} /> },
		],
	},
];

const bottomGroups = [
	{
		id: "feedback-support",
		label: "Feedback & Support",
		railLabel: "Support",
		icon: <MessageSquareText size={18} strokeWidth={1.5} />,
		items: [
			{ label: "Feedback", href: "/dashboard/feedback", icon: <ThumbsUp size={15} strokeWidth={1.5} /> },
			{ label: "Help Center", href: "/dashboard/#", icon: <Lightbulb size={15} strokeWidth={1.5} /> },
		],
	},
];

const allGroups = [...navGroups, ...bottomGroups];

function getGroupForPath(path: string): string {
	for (const group of allGroups) {
		for (const item of group.items) {
			const match = item.href === "/dashboard" ? path === "/dashboard" : path.startsWith(item.href);
			if (match) return group.id;
		}
	}
	return navGroups[0].id;
}

interface DashboardSidebarProps {
	isOpen: boolean;
	onClose: () => void;
	onOpenSettings?: () => void;
}

export default function DashboardSidebar({ isOpen, onClose, onOpenSettings }: DashboardSidebarProps) {
	const pathname = usePathname();
	const router = useRouter();
	const { data: usage } = useUsage();
	const { isCollapsed, setIsCollapsed } = useDashboard();
	const { user, logout } = useAuth();
	const [activeGroupId, setActiveGroupId] = useState(() => getGroupForPath(pathname));
	const [isProfileOpen, setIsProfileOpen] = useState(false);
	const isSettingsRoute = pathname.startsWith("/dashboard/settings");
	const showItemPanel = !isCollapsed;
	const sidebarWidthClass = showItemPanel ? "w-[324px]" : "w-[88px]";

	useEffect(() => {
		setActiveGroupId(getGroupForPath(pathname));
	}, [pathname]);

	const activeGroup = allGroups.find((g) => g.id === activeGroupId) ?? navGroups[0];

	const isEnterprisePlan = usage?.planType === "enterprise";
	const planLabel =
		user?.plan_type === "enterprise"
			? "Enterprise"
			: user?.plan_type === "standard"
				? "Standard"
				: user?.plan_type === "basic"
					? "Basic"
					: "Free";

	const remainingLabel = isEnterprisePlan
		? String(usage?.conversationsUsed ?? 0)
		: (usage?.conversationsRemaining ?? "-");
	const limitLabel = isEnterprisePlan ? "Unlimited" : (usage?.conversationsLimit ?? "Custom");
	const resetTimeLabel = usage?.resetDate
		? new Date(usage.resetDate).toLocaleString(undefined, {
				month: "short",
				day: "numeric",
				year: "numeric",
				hour: "numeric",
				minute: "2-digit",
			})
		: "-";

	const isActive = (href: string) => {
		if (href === "/dashboard") return pathname === "/dashboard";
		return pathname.startsWith(href);
	};

	const getGreeting = () => {
		const hour = new Date().getHours();
		if (hour < 12) return "Good morning";
		if (hour < 17) return "Good afternoon";
		return "Good evening";
	};

	return (
		<>
			{/* Mobile overlay */}
			{isOpen && <div className="fixed inset-0 bg-black/60 z-40 md:hidden" onClick={onClose} />}

			{/* Sidebar */}
			<aside
				className={cn(
					"fixed inset-y-0 left-0 z-50 flex h-full transition-all duration-300",
					"md:relative md:h-full",
					isOpen ? "translate-x-0" : "-translate-x-full",
					"md:translate-x-0",
					sidebarWidthClass,
					"border-r border-gray-200 dark:border-white/8",
				)}
			>
				{/* ── Icon strip ── */}
				<div
					className={cn(
						"flex h-full shrink-0 flex-col border-r transition-all duration-300",
						isCollapsed ? "w-[88px]" : "w-[88px]",
						"bg-gray-100 border-gray-200",
						"dark:bg-DashboardBlack dark:border-white/8",
					)}
				>
					{/* Logo */}
					<div
						className={cn(
							"flex h-14 shrink-0 items-center justify-center border-b",
							"border-gray-200 dark:border-white/8",
						)}
					>
						<Link href="/dashboard">
							<Image
								src={IMAGE_URLS.DASHBOARD_LOGO}
								alt="Witzo"
								width={60}
								height={60}
								className="h-[30px] w-[30px] rounded-lg object-cover"
							/>
						</Link>
					</div>

					{/* Group icons */}
					<nav
						className={cn(
							"flex flex-1 flex-col overflow-hidden py-3",
							isCollapsed ? "items-center px-1.5" : "items-stretch gap-1 px-2",
						)}
					>
						{navGroups.map((group) => {
							const isActiveGroup = activeGroupId === group.id;
							return (
								<button
									key={group.id}
									onClick={() => {
										setActiveGroupId(group.id);
										if (isCollapsed) setIsCollapsed(false);
										router.push(group.items[0].href);
									}}
									title={isCollapsed ? group.label : undefined}
									className={cn(
										"transition-all duration-150 px-4 py-3",
										isCollapsed
											? "flex items-center justify-center rounded-lg"
											: "flex  w-full flex-col items-center justify-center  gap-1.5 rounded-[5px]  text-center px-2 py-3",
										isActiveGroup
											? "bg-gray-900 text-white dark:bg-[#2A2A2A] dark:text-white"
											: "text-black hover:bg-gray-200 dark:text-white/80 dark:hover:bg-[#1a1a1a] dark:hover:text-white/80",
									)}
								>
									<span>{group.icon}</span>
									{!isCollapsed && (
										<span
											className={cn(
												"text-[11px] font-medium leading-[1.05]",
												isActiveGroup ? "text-white" : "text-inherit",
											)}
										>
											{group.railLabel}
										</span>
									)}
								</button>
							);
						})}
					</nav>

					<div className="flex flex-col gap-6 px-3">
						<button
							onClick={onOpenSettings}
							data-tooltip-id={!isCollapsed ? "sidebar-tooltip" : "sidebar-tooltip"}
							data-tooltip-content={!isCollapsed ? "Invite-members" : "Invite-members"}
							className={cn(
								"transition-all duration-150 cursor-pointer",
								isCollapsed
									? "flex items-center justify-center rounded-[5px] mx-auto"
									: "flex w-full flex-col items-center justify-center gap-1.5 rounded-[5px]  text-center",
								isSettingsRoute ? " dark:text-white" : "text-black dark:text-white/45 dark:hover:text-white/80",
							)}
						>
							<span>
								<UserPlus strokeWidth={1.25} size={20} />
							</span>
						</button>
						<button
							onClick={() => {
								setActiveGroupId("feedback-support");
								if (isCollapsed) setIsCollapsed(false);
								router.push(bottomGroups[0].items[0].href);
							}}
							data-tooltip-id={isCollapsed ? "sidebar-tooltip" : ""}
							data-tooltip-content={isCollapsed ? "Feedback-support" : ""}
							className={cn(
								"transition-all duration-150 cursor-pointer",
								isCollapsed
									? "flex items-center justify-center rounded-[5px] mx-auto"
									: "flex w-full flex-col items-center justify-center gap-1.5 rounded-[5px]  text-center",
								activeGroupId === "feedback-support"
									? "dark:text-white bg-black px-3 py-3"
									: "text-black dark:text-white/45 dark:hover:text-white/80",
							)}
						>
							<span>
								{activeGroupId === "feedback-support" ? (
									<MessageSquareText size={20} strokeWidth={1.25} className="text-white" />
								) : (
									<MessageSquareText size={20} strokeWidth={1.25} />
								)}
							</span>
						</button>
					</div>

					<div
						className={cn(
							"flex shrink-0 flex-col border-t pt-3 my-5",
							isCollapsed ? "items-center gap-0.5 px-1.5" : "items-stretch gap-1.5 px-2.5",
							"border-gray-200 dark:border-white/8",
						)}
					>
						{/* User avatar + dropdown */}
						<div className="relative mt-auto">
							<button
								onClick={() => setIsProfileOpen(!isProfileOpen)}
								className="flex h-9 w-9 cursor-pointer mx-auto items-center justify-center rounded-full bg-black text-base font-bold text-white hover:bg-gray-800 dark:bg-white dark:text-black dark:hover:bg-gray-100 transition-colors"
							>
								{user?.email?.[0].toUpperCase()}
							</button>

							{isProfileOpen && (
								<>
									<div className="fixed inset-0 z-10" onClick={() => setIsProfileOpen(false)} />
									<div className="absolute left-0 bottom-full mb-2 z-20 w-56 origin-bottom-left animate-in overflow-hidden rounded-xl border border-gray-200 bg-white shadow-lg fade-in zoom-in duration-200 dark:border-white/10 dark:bg-[#111]">
										<div className="border-b border-gray-100 px-4 py-3 dark:border-white/10">
											<p className="text-sm text-black dark:text-white/40">Workspace</p>
											<p className="truncate  flex justify-between items-center text-sm font-semibold text-gray-900 dark:text-white mb-0!">
												{getUsernameFromEmail(user?.email)}
												<span className="inline-block text-sm -mt-1 text-purple-600 dark:text-white/70">
													{planLabel}
												</span>
											</p>
										</div>
										<div className="p-1.5">
											<button
												onClick={() => {
													setIsProfileOpen(false);
													router.push("/dashboard/settings?section=profile");
												}}
												className="flex w-full items-center gap-2.5 rounded-lg px-3 py-2 text-left text-sm cursor-pointer font-medium text-gray-700 hover:bg-gray-100 dark:text-white/70 dark:hover:bg-white/8 dark:hover:text-white transition-colors"
											>
												Update Profile
											</button>
											<button
												onClick={() => {
													logout();
													setIsProfileOpen(false);
												}}
												className="flex w-full items-center gap-2.5 rounded-lg px-3 py-2 text-left text-sm cursor-pointer font-medium text-gray-700 hover:bg-gray-100 dark:text-white/70 dark:hover:bg-white/8 dark:hover:text-white transition-colors"
											>
												<LogOutIcon className="h-4 w-4 text-gray-400 dark:text-white/35" />
												Log out
											</button>
										</div>
									</div>
								</>
							)}
						</div>
					</div>
				</div>

				{/* ── Item panel ── */}
				{showItemPanel && (
					<div className={cn("flex h-full flex-1 flex-col overflow-hidden", "bg-white", "dark:bg-DashboardBlack")}>
						{/* Panel header */}
						<div
							className={cn(
								"flex h-14 shrink-0 items-center border-b",
								"border-gray-100 dark:border-white/8",
								activeGroupId === "ai-agent" ? "px-3" : "px-3",
							)}
						>
							{activeGroupId === "ai-agent" ? (
								<div className="text-[13px] text-black font-semibold leading-[16px] dark:text-white">
									{getUsernameFromEmail(user?.email)}&apos;s Workspace <br />
									<span className="text-black/70 font-light! dark:text-white/70">{planLabel}</span>
								</div>
							) : (
								// <span className={cn("text-[14px] font-semibold tracking-[0.1em]", "text-gray-400 dark:text-white/40")}>
								// 	{activeGroup.label}
								// </span>
								<div className="text-[13px] text-black font-semibold leading-[16px] dark:text-white">
									{getUsernameFromEmail(user?.email)}&apos;s Workspace <br />
									<span className="text-black/70 font-light! dark:text-white/70">{planLabel}</span>
								</div>
							)}
						</div>

						{/* Nav items */}
						<nav className="flex-1 overflow-y-auto px-2 py-2 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden">
							{activeGroup.items.map((item) => {
								const active = isActive(item.href);
								return (
									<Link
										key={item.href}
										href={item.href}
										onClick={() => {
											if (window.innerWidth < 768) onClose();
										}}
										className={cn(
											"group flex items-center gap-3 rounded-lg px-3 py-2.5 mb-0.5 transition-colors duration-100",
											active
												? "bg-gray-100 text-gray-900 dark:bg-[#2A2A2A] dark:text-white"
												: "text-black hover:bg-gray-50 hover:text-gray-800 dark:text-white/80 dark:hover:bg-[#1a1a1a] dark:hover:text-white",
										)}
									>
										<span
											className={cn(
												"shrink-0",
												active
													? "text-black dark:text-white"
													: "text-black group-hover:text-gray-600 dark:text-white/80 dark:group-hover:text-white/70",
											)}
										>
											{item.icon}
										</span>
										<span className={cn("text-[14px]", active ? "font-semibold" : "font-medium")}>{item.label}</span>
										{active && <ChevronRight size={13} className="ml-auto text-gray-400 dark:text-white/30" />}
									</Link>
								);
							})}
						</nav>

						{/* Usage card */}
						<div className={cn("min-h-[132px] shrink-0 border-t p-3", "border-gray-100 dark:border-white/8")}>
							<div
								className={cn(
									"rounded-lg border p-3",
									"border-gray-200 bg-gray-50 dark:border-white/5 dark:bg-white/3",
								)}
							>
								<div className="flex items-center justify-between mb-1">
									<span className="text-[12px] font-medium text-black dark:text-white/45">Conversations Left</span>
									{!isEnterprisePlan && (
										<Link
											href="/dashboard/subscription"
											className={cn(
												"rounded border px-2 py-0.5 text-[10px] font-medium transition-colors",
												"border-gray-300 text-gray-600 hover:bg-gray-200",
												"dark:border-white/20 dark:text-white/60 dark:hover:bg-white/10 dark:hover:text-white",
											)}
										>
											Upgrade
										</Link>
									)}
								</div>
								<span className="text-[17px] font-bold text-gray-900 dark:text-white">
									{remainingLabel}
									<span className="text-[13px] font-normal text-gray-400 dark:text-white/35"> / {limitLabel}</span>
								</span>
								<p className="text-[10.5px] text-gray-400 mt-0.5 !mb-0 dark:text-white/30">Resets {resetTimeLabel}</p>
							</div>
						</div>
					</div>
				)}
			</aside>
			<Tooltip id="sidebar-tooltip" place="right" className="!z-[9999]" />
		</>
	);
}
