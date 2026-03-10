"use client";

import React, { useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import {
	Search,
	ChevronDown,
	ChevronRight,
	FileText,
	Folder,
	ChevronLeft,
	PanelLeftClose,
	PanelLeftOpen,
} from "lucide-react";
import { helpSidebarData } from "@/data/content/Help/helpData";
import { cn } from "@/lib/utils";
import { IMAGE_URLS } from "@/constants/images.constants";
import Image from "next/image";

export default function HelpSidebar() {
	const pathname = usePathname();
	const [openCategories, setOpenCategories] = useState<string[]>(["Getting Started"]);
	const [isCollapsed, setIsCollapsed] = useState(false);

	const toggleCategory = (title: string) => {
		setOpenCategories((prev) => (prev.includes(title) ? prev.filter((t) => t !== title) : [...prev, title]));
	};

	return (
		<aside
			className={cn(
				"h-full border-r border-black/20 bg-white flex flex-col overflow-hidden shrink-0 transition-all duration-300 ease-in-out relative",
				isCollapsed ? "w-16" : "w-80",
			)}
		>
			<div className={cn("p-4", isCollapsed && "items-center px-2")}>
				<Link
					href="/"
					className={cn("flex z-[9999] items-center gap-2 mb-4 cursor-pointer", isCollapsed && "justify-center")}
				>
					{isCollapsed ? (
						<Image
							src={IMAGE_URLS.WITZO_LOGO}
							alt="WITZO Logo"
							width={32}
							height={32}
							className="w-8 h-8 object-contain"
						/>
					) : (
						<Image
							src={IMAGE_URLS.WITZO_LOGO_TEXT}
							alt="WITZO Logo"
							width={124}
							height={46}
							className="w-[100px] md:w-[150px]"
						/>
					)}
				</Link>
				<div className="relative group">
					<Search
						className={cn(
							"absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400 group-focus-within:text-gray-900 transition-colors",
							isCollapsed && "left-1/2 -translate-x-1/2",
						)}
					/>
					{!isCollapsed && (
						<input
							type="text"
							placeholder="Find help"
							className="w-full pl-10 pr-10 py-2.5 bg-[#f8f9fa] border-none rounded-sm text-[13px] placeholder:text-gray-500 focus:outline-none focus:ring-1 focus:ring-gray-200 transition-all font-normal"
						/>
					)}
				</div>
			</div>

			<nav className={cn("flex-1 overflow-y-auto px-4 pb-12 space-y-1 scrollbar-hide", isCollapsed && "px-2")}>
				{helpSidebarData.map((category) => {
					// Standalone item case
					if (category.slug && !category.items) {
						const href = `/help/${category.slug}`;
						const isActive = pathname === href;
						return (
							<Link
								key={category.slug}
								href={href}
								title={isCollapsed ? category.title : undefined}
								className={cn(
									"w-full flex items-center gap-2 px-3 py-2 text-[14px] font-normal transition-colors group rounded-sm",
									isActive ? "bg-gray-200 text-black" : "text-black hover:bg-gray-200 hover:text-black",
									isCollapsed && "justify-center px-0",
								)}
							>
								<FileText className={cn("w-3.5 h-3.5 shrink-0", isActive ? "text-black" : "text-black")} />
								{!isCollapsed && <span>{category.title}</span>}
							</Link>
						);
					}

					// Category with dropdown case
					const isOpen = openCategories.includes(category.title);
					return (
						<div key={category.title} className="space-y-1">
							<button
								onClick={() => !isCollapsed && toggleCategory(category.title)}
								title={isCollapsed ? category.title : undefined}
								className={cn(
									"w-full flex items-center gap-2 px-2 py-2 text-[14px] font-normal text-black hover:bg-gray-200 hover:text-black transition-colors group rounded-sm",
									isCollapsed && "justify-center px-0",
								)}
							>
								{!isCollapsed && (
									<>
										{isOpen ? (
											<ChevronDown className="w-3.5 h-3.5 text-black shrink-0" />
										) : (
											<ChevronRight className="w-3.5 h-3.5 text-black shrink-0" />
										)}
									</>
								)}
								<Folder className="w-3.5 h-3.5 text-black fill-gray-100 shrink-0" />
								{!isCollapsed && <span>{category.title}</span>}
							</button>

							{isOpen && category.items && (
								<div className="pl-4 space-y-0.5">
									{category.items.map((item) => {
										const href = `/help/${item.slug}`;
										const isActive = pathname === href;
										return (
											<Link
												key={item.slug}
												href={href}
												title={isCollapsed ? item.title : undefined}
												className={cn(
													"flex items-center gap-2 px-3 py-2 rounded-sm text-[13px] transition-all",
													isActive
														? "bg-gray-200 text-black font-normal"
														: "text-black hover:bg-gray-200 hover:text-black font-normal",
													isCollapsed && "justify-center px-0",
												)}
											>
												<FileText className={cn("w-3.5 h-3.5 shrink-0", isActive ? "text-black" : "text-black/70")} />
												{!isCollapsed && <span>{item.title}</span>}
											</Link>
										);
									})}
								</div>
							)}
						</div>
					);
				})}
			</nav>
		</aside>
	);
}
