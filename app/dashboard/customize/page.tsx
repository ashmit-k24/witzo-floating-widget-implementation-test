"use client";

import DashboardCustomizationTab from "@/components/Molecules/Dashboard/CustomizeTab/DashboardCustomizationTab";
import SidebarToggle from "@/components/Organisms/Dashboard/SidebarToggle";

export default function CustomizePage() {
	return (
		<div className="OverflowPanel px-2">
			<div className="mx-auto bg-white px-5 dark:bg-[#0A0A0A] border dark:border-[#2A2A2A]  pb-7.5 pb-7.5 rounded-[5px]">
				<SidebarToggle />

				<div className="mx-auto pt-7.5">
					<div className="flex items-end justify-between gap-4 mb-6">
						<div>
							<h1 className="text-[36px]! !font-normal dark:text-white text-[#202224]">Customize Widget</h1>
							<p className="dark:text-white/60 text-base !mb-0">Design your chatbot widget to match your brand</p>
						</div>
					</div>
				</div>
				<DashboardCustomizationTab mode="standalone" />
			</div>
		</div>
	);
}
