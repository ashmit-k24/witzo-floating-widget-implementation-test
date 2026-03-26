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
	cardDescription?: ReactNode;
	stats?: Stat[];
	children: ReactNode;
	variant?: "light" | "dark";
}

export default function AuthSplitShell({
	sideEyebrow,
	sideTitle,
	sideDescription,
	cardTitle,
	cardDescription,
	stats,
	children,
	variant = "light",
}: AuthSplitShellProps) {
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
							<Link href={"/"}>
								<Image
									src={IMAGE_URLS.LOGIN_LOGO}
									alt="Login Logo"
									height={47}
									width={43}
									className="object-cover mx-auto mb-[24px]"
								/>
							</Link>
							<h2
								className={cn(
									"text-[28px] sm:text-[36px] font-medium text-center mb-2",
									variant === "dark" ? "text-white" : "text-[#1a1a1a]",
								)}
							>
								{cardTitle}
							</h2>
							{cardDescription ? <p className="mt-3 text-sm text-black text-center">{cardDescription}</p> : null}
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

					{/* Side copy */}
					{/* <div className="absolute inset-x-0 bottom-0 p-8 bg-gradient-to-t from-black/65 via-black/45 to-transparent text-white space-y-4">
						<div className="text-xs uppercase tracking-[0.24em] text-white/60">{sideEyebrow}</div>
						<h3 className="text-2xl font-semibold leading-7">{sideTitle}</h3>
						<p className="text-sm leading-6 text-white/70">{sideDescription}</p>
						{stats && stats.length > 0 ? (
							<div className="grid grid-cols-3 gap-3 pt-2">
								{stats.map((item) => (
									<div
										key={`${item.label}-${item.value}`}
										className="rounded-lg border border-white/10 bg-white/5 px-3 py-2 text-center"
									>
										<div className="text-lg font-semibold">{item.value}</div>
										<div className="text-[11px] uppercase tracking-wide text-white/60">{item.label}</div>
									</div>
								))}
							</div>
						) : null}
					</div> */}
				</div>
			</div>
		</>
	);
}
