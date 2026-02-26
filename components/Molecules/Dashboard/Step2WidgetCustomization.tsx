"use client";

import DashboardCustomizationTab from "@/components/Molecules/Dashboard/CustomizeTab/DashboardCustomizationTab";

interface Step2WidgetCustomizationProps {
	onBack?: () => void;
	onNext?: () => void;
	mode?: "wizard" | "standalone";
}

export default function Step2WidgetCustomization(props: Step2WidgetCustomizationProps) {
	return <DashboardCustomizationTab {...props} />;
}
