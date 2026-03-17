"use client";

import { IMAGE_URLS } from "@/constants/images.constants";
import Image from "next/image";
import Link from "next/link";
import type { ReactNode } from "react";

type Stat = {
	label: string;
	value: string;
};

interface AuthSplitShellProps {
	sideEyebrow: string;
	sideTitle: string;
	sideDescription: string;
	cardTitle: string;
	cardDescription?: string;
	stats: Stat[];
	children: ReactNode;
}

export default function AuthSplitShell({
	sideEyebrow,
	sideTitle,
	sideDescription,
	cardTitle,
	cardDescription,
	stats,
	children,
}: AuthSplitShellProps) {
	return (
		<div className="relative bg-[#07070b] text-white">
			{/* Ambient background */}
			<div className="pointer-events-none fixed inset-0 bg-[radial-gradient(circle_at_top_left,rgba(164,58,127,0.22),transparent_34%),radial-gradient(circle_at_top_right,rgba(121,8,251,0.17),transparent_30%),radial-gradient(circle_at_bottom_right,rgba(255,255,255,0.04),transparent_30%)]" />
			<div className="pointer-events-none fixed inset-x-0 top-0 h-24 bg-[linear-gradient(180deg,rgba(255,255,255,0.055),transparent)]" />
			<div className="pointer-events-none fixed left-[6%] top-[8%] h-64 w-64 rounded-full bg-[#7908fb]/14 blur-[120px]" />
			<div className="pointer-events-none fixed bottom-[6%] right-[8%] h-72 w-72 rounded-full bg-[#a43a7f]/12 blur-[130px]" />

			<div className="relative mx-auto flex max-w-[1500px] lg:h-[100dvh]">
				{/* ── Left panel — sticky on desktop ── */}
				<div className="hidden lg:sticky lg:top-0 lg:flex lg:h-[100dvh] lg:w-[46%] lg:flex-none xl:w-1/2">
					<section className="flex h-full w-full flex-col px-10 py-7 xl:px-14">
						{/* Logo row */}
						<div className="flex items-center justify-between">
							<Link href="/" className="inline-flex">
								<Image
									src={IMAGE_URLS.HEADER_LOGO}
									alt="Witzo"
									width={156}
									height={52}
									className="h-auto w-[130px] xl:w-[144px]"
								/>
							</Link>
							<div className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/[0.03] px-3 py-1 text-[11px] text-white/60 backdrop-blur-sm">
								Secure workspace
							</div>
						</div>

						{/* Main copy — centered vertically */}
						<div className="flex flex-1 items-center">
							<div className="w-full max-w-[500px]">
								<div className="inline-flex items-center gap-2 rounded-full border border-[#d3b1ff]/18 bg-white/[0.04] px-3 py-1 text-[9px] font-semibold uppercase tracking-[0.22em] text-[#d8c0ff]">
									{sideEyebrow}
								</div>
								<h1 className="mt-4 max-w-[14ch] text-[clamp(2rem,3.2vw,3rem)] font-semibold leading-[1.03] tracking-[-0.045em] text-white">
									{sideTitle}
								</h1>
								<p className="mt-3.5 max-w-[46ch] text-[14px] leading-6 text-white/64 xl:text-[15px] xl:leading-7">
									{sideDescription}
								</p>

								<div className="mt-6 grid grid-cols-3 gap-2">
									{stats.map((stat) => (
										<div
											key={stat.label}
											className="rounded-[14px] border border-white/10 bg-white/[0.04] p-3 backdrop-blur-sm"
										>
											<div className="text-[17px] font-semibold tracking-[-0.03em] text-white">{stat.value}</div>
											<div className="mt-0.5 text-[11px] text-white/52">{stat.label}</div>
										</div>
									))}
								</div>
							</div>
						</div>
					</section>
				</div>

				{/* ── Right panel — scrollable on desktop ── */}
				<div className="flex min-h-[100dvh] w-full flex-col lg:h-[100dvh] lg:w-[54%] lg:flex-none lg:overflow-y-auto xl:w-1/2 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden">
					{/* Mobile logo */}
					<div className="flex items-center px-5 pt-5 sm:px-8 lg:hidden">
						<Link href="/" className="inline-flex">
							<Image src={IMAGE_URLS.HEADER_LOGO} alt="Witzo" width={156} height={52} className="h-auto w-[108px]" />
						</Link>
					</div>

					<section className="flex flex-1 items-center justify-center px-4 py-6 sm:px-6 lg:px-10 lg:py-7 xl:px-14">
						<div className="w-full max-w-[480px] mt-[40px]">
							{/* Card */}
							<div className="rounded-[24px] border border-white/[0.09] bg-[linear-gradient(180deg,rgba(22,22,30,0.94),rgba(13,13,18,0.92))] p-5 shadow-[0_24px_72px_rgba(0,0,0,0.38)] backdrop-blur-xl sm:p-6">
								<div className="mb-4">
									<h2 className="text-[1.6rem] font-semibold tracking-[-0.038em] text-white sm:text-[1.75rem]">
										{cardTitle}
									</h2>
									{cardDescription ? (
										<p className="mt-2 max-w-[44ch] text-[13px] leading-5 text-white/58">{cardDescription}</p>
									) : null}
								</div>

								<div className="rounded-[18px] border border-white/[0.07] bg-[linear-gradient(180deg,rgba(255,255,255,0.028),rgba(255,255,255,0.012))] p-4 sm:p-5">
									{children}
								</div>
							</div>
						</div>
					</section>
				</div>
			</div>
		</div>
	);
}
