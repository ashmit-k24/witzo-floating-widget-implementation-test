"use client";

import DashboardCustomizationTabStep2 from "./CustomizeTab/DashboardCustomizationTabStep2";

interface Step2WidgetCustomizationProps {
	onBack?: () => void;
	onNext?: () => void;
	mode?: "wizard" | "standalone";
}

export default function Step2WidgetCustomization(props: Step2WidgetCustomizationProps) {
	return <DashboardCustomizationTabStep2 {...props} />;
}
