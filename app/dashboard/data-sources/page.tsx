"use client";

import DataSourceTab from "@/components/Molecules/Dashboard/DataSource/DataSourceTab";

export default function DataSourcesPage() {
	return (
		<div className="space-y-6 min-h-[calc(100vh-100px)] ">
			<div className="">
				<DataSourceTab mode="standalone" />
			</div>
		</div>
	);
}
