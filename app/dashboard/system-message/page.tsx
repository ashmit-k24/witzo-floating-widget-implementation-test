"use client";

import SystemMessagePanel from "@/components/Molecules/Dashboard/SystemMessage/SystemMessagePanel";
import SidebarToggle from "@/components/Organisms/Dashboard/SidebarToggle";

export default function SystemMessagePage() {
	return (
		<div className="OverflowPanel px-2">
			<div className="mx-auto rounded-[5px] border bg-white pb-7.5 pb-7.5 px-5 dark:border-[#2A2A2A] dark:bg-[#0A0A0A]">
				<SidebarToggle />

				<div className="mx-auto pt-7.5">
					<div className="mb-6 flex items-end justify-between gap-4">
						<div>
							<h1 className="text-[36px]! !font-normal text-[#202224] dark:text-white">System Message</h1>
							<p className="!mb-0 text-base text-[#202224]/62 dark:text-white/60">
								Control the instructions your AI follows before answering visitors.
							</p>
						</div>
					</div>
				</div>

				<SystemMessagePanel mode="dashboard" />
			</div>
		</div>
	);
}
