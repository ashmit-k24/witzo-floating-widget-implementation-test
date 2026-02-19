"use client";

import DashboardCustomizationTab from "@/components/Molecules/Dashboard/CustomizeTab/DashboardCustomizationTab";
import ShinyText from "@/components/ShinyText";

export default function CustomizePage() {
	return (
		<div className="px-10 space-y-6 pt-6 pb-10 bg-gradient-to-r from-[#F4F4FF] to-[#FFF1F9] min-h-screen">
			<div className=" max-w-7xl mx-auto">
				<div className="mb-6">
					<h1>
						<ShinyText text="Customize Widget" className="text-4xl" color="#111111" shineColor="#878787ff" />
					</h1>
					<p className="text-gray-600 mt-1">Design your chatbot widget to match your brand</p>
				</div>
				<DashboardCustomizationTab mode="standalone" />
			</div>
		</div>
	);
}
