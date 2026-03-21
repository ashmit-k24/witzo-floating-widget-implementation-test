"use client";

import { IMAGE_URLS } from "@/constants/images.constants";
import { cn } from "@/lib/utils";
import { useDashboard } from "@/providers/DashboardContext";
import { useUsage } from "@/providers/usage";
import {
	Bot,
	ChevronRight,
	CreditCard,
	Database,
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
} from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { useEffect, useState } from "react";

const navGroups = [
	{
		id: "ai-agent",
		label: "AI Agent",
		railLabel: "Agent",
		icon: <Bot size={18} strokeWidth={1.5} />,
		items: [
			{ label: "Overview", href: "/dashboard", icon: <House size={15} strokeWidth={1.5} /> },
			{ label: "System Message", href: "/dashboard/system-message", icon: <Lightbulb size={15} strokeWidth={1.5} /> },
		],
	},
	{
		id: "conversations",
		label: "Conversations",
		railLabel: "Chats",
		icon: <MessageSquare size={18} strokeWidth={1.5} />,
		items: [
			{
				label: "Chat History",
				href: "/dashboard/chat-history",
				icon: <MessageSquareText size={15} strokeWidth={1.5} />,
			},
			{ label: "Leads", href: "/dashboard/leads", icon: <Users size={15} strokeWidth={1.5} /> },
			{ label: "Feedback", href: "/dashboard/feedback", icon: <ThumbsUp size={15} strokeWidth={1.5} /> },
		],
	},
	{
		id: "configuration",
		label: "Configuration",
		railLabel: "Setup",
		icon: <Settings2 size={18} strokeWidth={1.5} />,
		items: [
			{ label: "Data Sources", href: "/dashboard/data-sources", icon: <Database size={15} strokeWidth={1.5} /> },
			{
				label: "Customize Widget",
				href: "/dashboard/customize",
				icon: <SlidersHorizontal size={15} strokeWidth={1.5} />,
			},
			{ label: "Embed Code", href: "/dashboard/embed", icon: <SquareCode size={15} strokeWidth={1.5} /> },
			{ label: "Lead Webhook", href: "/dashboard/lead-webhook", icon: <Webhook size={15} strokeWidth={1.5} /> },
		],
	},
	{
		id: "billing",
		label: "Billing",
		railLabel: "Billing",
		icon: <Wallet size={18} strokeWidth={1.5} />,
		items: [
			{ label: "Subscription", href: "/dashboard/subscription", icon: <CreditCard size={15} strokeWidth={1.5} /> },
		],
	},
];

function getGroupForPath(path: string): string {
	for (const group of navGroups) {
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
	const [activeGroupId, setActiveGroupId] = useState(() => getGroupForPath(pathname));
	const isSettingsRoute = pathname.startsWith("/dashboard/settings");
	const showItemPanel = !isCollapsed && !isSettingsRoute;
	const sidebarWidthClass = showItemPanel ? "w-[324px]" : "w-[88px]";

	useEffect(() => {
		setActiveGroupId(getGroupForPath(pathname));
	}, [pathname]);

	const activeGroup = navGroups.find((g) => g.id === activeGroupId) ?? navGroups[0];

	const isEnterprisePlan = usage?.planType === "enterprise";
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
						isCollapsed ? "w-15" : "w-[88px]",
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
								width={30}
								height={30}
								className="h-[30px] w-[30px] rounded-lg object-cover"
							/>
						</Link>
					</div>

					{/* Group icons */}
					<nav
						className={cn(
							"flex flex-1 flex-col overflow-hidden py-3",
							isCollapsed ? "items-center gap-0.5 px-1.5" : "items-stretch gap-1.5 px-2.5",
						)}
					>
						{navGroups.map((group) => {
							const isActiveGroup = !isSettingsRoute && activeGroupId === group.id;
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
										"transition-all duration-150",
										isCollapsed
											? "flex h-9 w-9 items-center justify-center rounded-lg"
											: "flex min-h-[60px] w-full flex-col items-center justify-center gap-1.5 rounded-[5px] px-2 py-2 text-center",
										isActiveGroup
											? "bg-gray-900 text-white shadow-[0_10px_24px_rgba(17,24,39,0.18)] dark:bg-[#2A2A2A] dark:text-white"
											: "text-gray-400 hover:bg-gray-200 hover:text-gray-700 dark:text-white/45 dark:hover:bg-[#1a1a1a] dark:hover:text-white/80",
									)}
								>
									<span>{group.icon}</span>
									{!isCollapsed && (
										<span
											className={cn(
												"max-w-[56px] text-[11px] font-medium leading-[1.05]",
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

					{/* Strip footer */}
					<div
						className={cn(
							"flex min-h-[132px] shrink-0 flex-col border-t pt-3",
							isCollapsed ? "items-center gap-0.5 px-1.5 pb-4" : "items-stretch gap-1.5 px-2.5 pb-5",
							"border-gray-200 dark:border-white/8 !pb-8",
						)}
					>
						<button
							onClick={onOpenSettings}
							title={isCollapsed ? "Settings" : undefined}
							className={cn(
								"transition-all duration-150",
								isCollapsed
									? "flex h-9 w-9 items-center justify-center rounded-lg"
									: "flex min-h-[64px] w-full flex-col items-center justify-center gap-1.5 rounded-2xl px-2 py-3 text-center",
								isSettingsRoute
									? "bg-gray-900 text-white shadow-[0_10px_24px_rgba(17,24,39,0.18)] dark:bg-[#2A2A2A] dark:text-white"
									: "text-gray-400 hover:bg-gray-200 hover:text-gray-700 dark:text-white/45 dark:hover:bg-[#1a1a1a] dark:hover:text-white/80",
							)}
						>
							<span>
								<Settings size={17} />
							</span>
							{!isCollapsed && <span className="max-w-[56px] text-[11px] font-medium leading-[1.05]">Settings</span>}
						</button>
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
								activeGroupId === "ai-agent" ? "justify-center px-2" : "px-4",
							)}
						>
							{activeGroupId === "ai-agent" ? (
								<span className="text-[15px] font-semibold text-gray-900 dark:text-white">Hey!, {getGreeting()}</span>
							) : (
								<span
									className={cn(
										"text-[14px] font-semibold uppercase tracking-[0.1em]",
										"text-gray-400 dark:text-white/40",
									)}
								>
									{activeGroup.label}
								</span>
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
												: "text-gray-500 hover:bg-gray-50 hover:text-gray-800 dark:text-white/55 dark:hover:bg-[#1a1a1a] dark:hover:text-white",
										)}
									>
										<span
											className={cn(
												"shrink-0",
												active
													? "text-gray-700 dark:text-white"
													: "text-gray-400 group-hover:text-gray-600 dark:text-white/35 dark:group-hover:text-white/70",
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
									<span className="text-[11px] font-medium text-gray-500 dark:text-white/45">Conversations Left</span>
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
		</>
	);
}
