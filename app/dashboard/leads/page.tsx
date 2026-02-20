"use client";

import LeadsTab from "@/components/Molecules/Dashboard/Leads/LeadsTab";
import ShinyText from "@/components/ShinyText";

export default function LeadsPage() {
	return (
		<div className="px-10 space-y-6 min-h-[calc(100vh-70px)] pt-6 pb-10 bg-gradient-to-r from-[#F4F4FF] to-[#FFF1F9]">
			<div className="max-w-7xl mx-auto">
				<div className="mb-6">
					<h1>
						<ShinyText text="Leads" className="text-4xl" color="#111111" shineColor="#878787ff" />
					</h1>
					<p className="text-gray-600 mt-1">
						Visitor contact info and chat summaries auto-extracted from widget conversations
					</p>
				</div>
				<LeadsTab />
			</div>
		</div>
	);
}
