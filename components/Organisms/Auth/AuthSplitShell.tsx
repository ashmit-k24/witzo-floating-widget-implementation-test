"use client";

import { IMAGE_URLS } from "@/constants/images.constants";
import Image from "next/image";
import Link from "next/link";
import type { ReactNode } from "react";
import { cn } from "@/lib/utils";
import AnimatedLoginChat from "./AnimatedLoginChat";

type Stat = {
	label: string;
	value: string;
};

interface AuthSplitShellProps {
	sideEyebrow: string;
	sideTitle: string;
	sideDescription: string;
	cardTitle: ReactNode;
	cardDescription?: string;
	children: ReactNode;
	variant?: "light" | "dark";
}

export default function AuthSplitShell({ cardTitle, children, variant = "light" }: AuthSplitShellProps) {
	return (
		<>
			<div
				className={cn(
					"relative min-h-screen flex flex-col lg:flex-row",
					variant === "dark" ? "bg-[#0b0a0d]" : "bg-white",
				)}
			>
				{/* Main Content / Form Side */}
				<div className="flex-1 flex items-center justify-center py-12 px-4 sm:px-6 lg:px-8">
					<div className="w-full max-w-[400px]">
						<div>
							<Image
								src={IMAGE_URLS.LOGIN_LOGO}
								alt="Login Logo"
								height={47}
								width={43}
								className="object-cover mx-auto mb-[24px]"
							/>
							<h2
								className={cn(
									"text-[28px] sm:text-[36px] font-medium text-center mb-2",
									variant === "dark" ? "text-white" : "text-[#1a1a1a]",
								)}
							>
								{cardTitle}
							</h2>
							<div className="mt-4">{children}</div>
						</div>
					</div>
				</div>

				{/* Side Panel / Visual Side */}
				<div className="hidden lg:block lg:w-[450px] xl:w-[500px] relative overflow-hidden bg-gray-50 shrink-0">
					<Image
						src={IMAGE_URLS.LOGIN_BG}
						alt="Login Background"
						fill
						className="object-cover object-bottom"
						priority
					/>
					<div className="absolute inset-0 bg-black/10 transition-opacity group-hover:bg-black/20" />
					<AnimatedLoginChat />
				</div>
			</div>
		</>
	);
}
