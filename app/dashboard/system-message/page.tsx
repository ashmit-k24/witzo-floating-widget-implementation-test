"use client";

import SystemMessagePanel from "@/components/Molecules/Dashboard/SystemMessage/SystemMessagePanel";

export default function SystemMessagePage() {
	return (
		<div className="OverflowPanel px-2">
			<div className="mx-auto rounded-[5px] bg-white pb-7.5 px-5 dark:border-[#2A2A2A] dark:bg-[#0A0A0A]">
				<div className="mx-auto pt-3">
					<div className="mb-6 flex items-end justify-between gap-4">
						<div>
							<h1 className="text-[36px]! font-normal! text-black dark:text-white">System Message</h1>
							<p className="mb-0! text-black mt-2 dark:text-white/60">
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
