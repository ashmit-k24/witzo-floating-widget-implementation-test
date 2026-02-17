"use client";

import Step2WidgetCustomization from "@/components/Molecules/Dashboard/Step2WidgetCustomization";

export default function CustomizePage() {
	return (
		<div className="p-6 max-w-7xl mx-auto">
			<div className="mb-6">
				<h1 className="text-2xl font-bold text-gray-900">Customize Widget</h1>
				<p className="text-gray-600 mt-1">Design your chatbot widget to match your brand</p>
			</div>
			<Step2WidgetCustomization mode="standalone" />
		</div>
	);
}
