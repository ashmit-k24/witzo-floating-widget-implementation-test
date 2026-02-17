"use client";

import Step1DataCollection from "@/components/Molecules/Dashboard/Step1DataCollection";

export default function DataSourcesPage() {
	return (
		<div className="p-6 max-w-7xl mx-auto">
			<div className="mb-6">
				<h1 className="text-2xl font-bold text-gray-900">Data Sources</h1>
				<p className="text-gray-600 mt-1">Manage your scraped websites and uploaded documents</p>
			</div>
			<Step1DataCollection mode="standalone" />
		</div>
	);
}
