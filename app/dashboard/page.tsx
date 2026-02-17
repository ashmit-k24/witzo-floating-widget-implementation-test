"use client";

import DashboardFlow from "@/components/Organisms/Dashboard/DashboardFlow";
import OverviewPanel from "@/components/Organisms/Dashboard/panels/OverviewPanel";
import { useDashboard } from "@/providers/DashboardContext";
import { useWidget } from "@/providers/widget";
import { Loader2 } from "lucide-react";
import { useEffect, useState } from "react";

export default function DashboardPage() {
	const { data: widget, isLoading } = useWidget();
	const { setShowSidebar } = useDashboard();
	const [showWizard, setShowWizard] = useState<boolean | null>(null);

	// Determine initial wizard state once loading completes.
	// This runs only once (when showWizard is null) so that creating
	// a widget during Step 2 doesn't kick the user out of the wizard.
	useEffect(() => {
		if (!isLoading && showWizard === null) {
			const isFirstTime = !widget;
			setShowWizard(isFirstTime);
			setShowSidebar(!isFirstTime);
		}
	}, [isLoading, widget, showWizard, setShowSidebar]);

	if (isLoading || showWizard === null) {
		return (
			<div className="flex items-center justify-center min-h-[60vh]">
				<Loader2 className="h-8 w-8 animate-spin text-blue-600" />
			</div>
		);
	}

	// First-time user: show full setup wizard (Step 1 → 2 → 3) without sidebar
	// Only transitions to dashboard when wizard calls onSetupComplete
	if (showWizard) {
		return (
			<DashboardFlow
				onSetupComplete={() => {
					setShowWizard(false);
					setShowSidebar(true);
				}}
			/>
		);
	}

	// Returning user: show overview dashboard with sidebar
	return <OverviewPanel />;
}
