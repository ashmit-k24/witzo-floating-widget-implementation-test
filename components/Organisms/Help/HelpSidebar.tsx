"use client";

import React, { useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Search, ChevronDown, ChevronRight, FileText, Folder } from "lucide-react";
import { helpSidebarData } from "@/data/content/Help/helpData";
import { cn } from "@/lib/utils";
import { IMAGE_URLS } from "@/constants/images.constants";
import Image from "next/image";

export default function HelpSidebar() {
	const pathname = usePathname();
	const [openCategories, setOpenCategories] = useState<string[]>(["Getting Started"]);

	const toggleCategory = (title: string) => {
		setOpenCategories((prev) => (prev.includes(title) ? prev.filter((t) => t !== title) : [...prev, title]));
	};

	return (
		<aside className="w-80 h-full border-r border-black/20 bg-white flex flex-col overflow-hidden shrink-0">
			<div className="p-4">
				<Link href="/" className="flex z-[9999] items-center gap-2 mb-4 cursor-pointer">
					<Image
						src={IMAGE_URLS.WITZO_LOGO_TEXT}
						alt="WITZO Logo"
						width={124}
						height={46}
						className="w-[100px] md:w-[150px]"
					/>
				</Link>
				<div className="relative group">
					<Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400 group-focus-within:text-gray-900 transition-colors" />
					<input
						type="text"
						placeholder="Find help"
						className="w-full pl-10 pr-10 py-2.5 bg-[#f8f9fa] border-none rounded-sm text-[13px] placeholder:text-gray-500 focus:outline-none focus:ring-1 focus:ring-gray-200 transition-all font-normal"
					/>
				</div>
			</div>

			<nav className="flex-1 overflow-y-auto px-4 pb-12 space-y-1 scrollbar-hide">
				{helpSidebarData.map((category) => {
					// Standalone item case
					if (category.slug && !category.items) {
						const href = `/help/${category.slug}`;
						const isActive = pathname === href;
						return (
							<Link
								key={category.slug}
								href={href}
								className={cn(
									"w-full flex items-center gap-2 px-3 py-2 text-[14px] font-normal transition-colors group rounded-sm",
									isActive ? "bg-gray-200 text-black" : "text-black hover:bg-gray-200 hover:text-black",
								)}
							>
								<FileText className={cn("w-3.5 h-3.5", isActive ? "text-black" : "text-black")} />
								<span>{category.title}</span>
							</Link>
						);
					}

					// Category with dropdown case
					const isOpen = openCategories.includes(category.title);
					return (
						<div key={category.title} className="space-y-1">
							<button
								onClick={() => toggleCategory(category.title)}
								className="w-full flex items-center gap-2 px-2 py-2 text-[14px] font-normal text-black hover:bg-gray-200 hover:text-black transition-colors group rounded-sm"
							>
								{isOpen ? (
									<ChevronDown className="w-3.5 h-3.5 text-black" />
								) : (
									<ChevronRight className="w-3.5 h-3.5 text-black" />
								)}
								<Folder className="w-3.5 h-3.5 text-black fill-gray-100" />
								<span>{category.title}</span>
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
												className={cn(
													"flex items-center gap-2 px-3 py-2 rounded-sm text-[13px] transition-all",
													isActive
														? "bg-gray-200 text-black font-normal"
														: "text-black hover:bg-gray-200 hover:text-black font-normal",
												)}
											>
												<FileText className={cn("w-3.5 h-3.5", isActive ? "text-black" : "text-black/70")} />
												{item.title}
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
