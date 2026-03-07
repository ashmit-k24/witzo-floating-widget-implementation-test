"use client";

import React from "react";
import { cn } from "@/lib/utils";

type BrowserFrameProps = {
	children: React.ReactNode;
	title?: string;
	className?: string;
};

const BrowserFrame = ({ children, title, className }: BrowserFrameProps) => (
	<div
		className={cn(
			"w-full rounded-2xl overflow-hidden border border-gray-200/60 shadow-[0_32px_64px_-16px_rgba(0,0,0,0.1)] bg-white group hover:border-violet-300/50 transition-all duration-700",
			className,
		)}
	>
		<div className="bg-gray-50/80 backdrop-blur-md border-b border-gray-100 px-5 py-3.5 flex items-center justify-between">
			<div className="flex gap-2">
				<div className="w-3 h-3 rounded-full bg-[#FF5F56]" />
				<div className="w-3 h-3 rounded-full bg-[#FFBD2E]" />
				<div className="w-3 h-3 rounded-full bg-[#27C93F]" />
			</div>
			{title && (
				<div className="text-[10px] md:text-[11px] text-[#0f172a] tracking-wider uppercase bg-white px-5 py-1.5 rounded-full border border-gray-200/50 shadow-sm">
					{title}
				</div>
			)}
			<div className="w-12 h-1" />
		</div>
		<div className="relative bg-white min-h-[350px] p-6 flex flex-col overflow-hidden">{children}</div>
	</div>
);

export default BrowserFrame;
