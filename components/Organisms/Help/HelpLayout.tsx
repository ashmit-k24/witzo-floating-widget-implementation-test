"use client";

import React, { useEffect, useState, ReactNode } from "react";
import { cn } from "@/lib/utils";
import HelpSidebar from "./HelpSidebar";
import { IMAGE_URLS } from "@/constants/images.constants";
import Image from "next/image";
import Link from "next/link";
import { Menu, X } from "lucide-react";
import { usePathname } from "next/navigation";

export default function HelpLayout({ children }: { children: ReactNode }) {
	const [isOpen, setIsOpen] = useState(false);
	const pathname = usePathname();

	// Close the mobile drawer only after navigation completes (pathname changes),
	// instead of immediately on link click.
	useEffect(() => {
		setIsOpen(false);
	}, [pathname]);

	// `usePathname()` does not include hash fragments; close after hash navigation too.
	useEffect(() => {
		const onHashChange = () => setIsOpen(false);
		window.addEventListener("hashchange", onHashChange);
		return () => window.removeEventListener("hashchange", onHashChange);
	}, []);

	return (
		<div className="flex h-screen bg-white selection:bg-gray-900 selection:text-white overflow-hidden relative">
			{/* Mobile Header */}
			<div className="lg:hidden fixed top-0 left-0 right-0 h-16 bg-white border-b border-black/10 flex items-center justify-between px-2 md:px-6 z-40">
				<Link href="/" className={cn("flex z-[9999] items-center gap-2 cursor-pointer", isOpen && "justify-center")}>
					{isOpen ? (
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
				<button onClick={() => setIsOpen(!isOpen)} className="p-2 hover:bg-gray-100 rounded-md transition-colors">
					{isOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
				</button>
			</div>

			{/* Sidebar Overlay */}
			{isOpen && (
				<div className="lg:hidden fixed inset-0 bg-black/50 z-40 transition-opacity" onClick={() => setIsOpen(false)} />
			)}

			{/* Sidebar Container */}
			<div
				className={cn(
					"fixed lg:relative z-50 lg:z-0 h-full transition-transform duration-300 transform lg:transform-none",
					isOpen ? "translate-x-0" : "-translate-x-full lg:translate-x-0",
				)}
			>
				<HelpSidebar />
			</div>

			<main className="flex-1 overflow-y-auto bg-white pt-16 lg:pt-0" data-lenis-prevent>
				<div className="help-content-rendered mx-auto px-4 md:px-8 lg:px-12 py-8 lg:py-12 max-w-7xl">{children}</div>
			</main>
		</div>
	);
}
