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

	useEffect(() => {
		if (!isLoading && showWizard === null) {
			const isFirstTime = !user?.onboardingCompleted;
			setShowWizard(isFirstTime);
			setShowSidebar(!isFirstTime);
		}
	}, [isLoading, user, showWizard, setShowSidebar]);

	if (isLoading || showWizard === null) {
		return (
			<div className="flex min-h-[60vh] items-center justify-center">
				<Loader2 className="h-8 w-8 animate-spin text-blue-600" />
			</div>
		);
	}

	if (showWizard) {
		const resumeStep = Math.min((user?.onboardingStep ?? 0) + 1, 4);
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

	return <OverviewPanel />;
}
