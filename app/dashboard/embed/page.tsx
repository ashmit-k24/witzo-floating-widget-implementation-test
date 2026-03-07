"use client";

import EmbedCodeTab from "@/components/Molecules/Dashboard/EmbedCodeTab/EmbedCodeTab";
import SidebarToggle from "@/components/Organisms/Dashboard/SidebarToggle";

export default function EmbedPage() {
	return (
		<div className="OverflowPanel px-2">
			<div className="mx-auto bg-white dark:bg-[#0A0A0A] border dark:border-[#2A2A2A]  px-[30px] pb-[30px] rounded-[5px]">
				<SidebarToggle />

				<div className="mx-auto pt-[30px]">
					<div className="flex items-end justify-between gap-4 mb-6">
						<div>
							<h1 className="!text-[36px] !font-normal dark:text-white text-[#202224]">Embed Code</h1>
							<p className="dark:text-white/60 text-base !mb-0">Get the installation code for your website</p>
						</div>
					</div>
				</div>

				<EmbedCodeTab mode="standalone" />
			</div>
		</div>
	);
}
