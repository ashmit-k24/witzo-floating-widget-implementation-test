"use client";

import Step1DataCollection from "@/components/Molecules/Dashboard/Step1DataCollection";
import ShinyText from "@/components/ShinyText";

export default function DataSourcesPage() {
	return (
		<div className="p-6 max-w-7xl mx-auto space-y-6 my-2">
			<div className="mb-6">
				<h1>
					<ShinyText text="Data Sources" className="text-4xl" color="#111111" shineColor="#878787ff" />
				</h1>
				<p className="text-gray-600 mt-1">Manage your scraped websites and uploaded documents</p>
			</div>
			<Step1DataCollection mode="standalone" />
		</div>
	);
}
