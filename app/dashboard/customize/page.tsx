"use client";

import DashboardCustomizationTab from "@/components/Molecules/Dashboard/CustomizeTab/DashboardCustomizationTab";
import ShinyText from "@/components/ShinyText";

export default function CustomizePage() {
	return (
		<div className="px-10 max-w-7xl mx-auto space-y-6 mt-6 mb-10">
			<div className="mb-6">
				<h1>
					<ShinyText text="Customize Widget" className="text-4xl" color="#111111" shineColor="#878787ff" />
				</h1>
				<p className="text-gray-600 mt-1">Design your chatbot widget to match your brand</p>
			</div>
			<DashboardCustomizationTab mode="standalone" />
		</div>
	);
}
