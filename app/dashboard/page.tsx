"use client";

import DashboardFlow from "@/components/Organisms/Dashboard/DashboardFlow";
import OverviewPanel from "@/components/Organisms/Dashboard/panels/OverviewPanel";
import { useAuth } from "@/providers/AuthProvider";
import { useDashboard } from "@/providers/DashboardContext";
import { Loader2 } from "lucide-react";
import { useEffect, useState } from "react";

export default function DashboardPage() {
	const { user, isLoading } = useAuth();
	const { setShowSidebar } = useDashboard();
	const [showWizard, setShowWizard] = useState<boolean | null>(null);

	// Determine initial wizard state once auth loading completes.
	// This runs only once (when showWizard is null) so that completing
	// steps mid-wizard doesn't kick the user out of the wizard.
	useEffect(() => {
		if (!isLoading && showWizard === null) {
			const isFirstTime = !user?.onboardingCompleted;
			setShowWizard(isFirstTime);
			setShowSidebar(!isFirstTime);
		}
	}, [isLoading, user, showWizard, setShowSidebar]);

	if (isLoading || showWizard === null) {
		return (
			<div className="flex items-center justify-center min-h-[60vh]">
				<Loader2 className="h-8 w-8 animate-spin text-blue-600" />
			</div>
		);
	}

	// First-time user: show full setup wizard (Step 1 → 2 → 3) without sidebar.
	// Resume at the correct step based on backend-persisted onboardingStep.
	if (showWizard) {
		const resumeStep = Math.min((user?.onboardingStep ?? 0) + 1, 3);
		return (
			<DashboardFlow
				initialStep={resumeStep}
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
