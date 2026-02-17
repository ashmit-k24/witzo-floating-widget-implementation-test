"use client";

import Step3WidgetCode from "@/components/Molecules/Dashboard/Step3WidgetCode";

export default function EmbedPage() {
	return (
		<div className="p-6 max-w-7xl mx-auto">
			<div className="mb-6">
				<h1 className="text-2xl font-bold text-gray-900">Embed Code</h1>
				<p className="text-gray-600 mt-1">Get the installation code for your website</p>
			</div>
			<Step3WidgetCode mode="standalone" />
		</div>
	);
}
