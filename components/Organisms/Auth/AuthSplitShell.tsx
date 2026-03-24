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
		<>
			<div className="relative bg-[#ffdfdf] h-screen">
				<div className="flex justify-between">
					<div className="w-8/12">
						<div className="w-full max-w-[480px] mt-[40px]">
							<div className="rounded-[16px] bg-[linear-gradient(180deg,rgba(22,22,30,0.94),rgba(13,13,18,0.92))] p-6 shadow-[0_24px_72px_rgba(0,0,0,0.38)] backdrop-blur-xl sm:p-6">
								<div className="rounded-[18px]">{children}</div>
							</div>
						</div>
					</div>
					<div className="w-4/12">
						<Image
							src={IMAGE_URLS.LOGIN_BG}
							alt="Login Background"
							height={700}
							width={500}
							className="object-cover h-screen w-full"
						/>
					</div>
				</div>
			</div>
		</>
	);
}
