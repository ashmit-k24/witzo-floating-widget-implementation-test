"use client";

import Step1DataCollection from "@/components/Molecules/Dashboard/Step1DataCollection";
import Step2WidgetCustomization from "@/components/Molecules/Dashboard/Step2WidgetCustomization";
import Step3WidgetCode from "@/components/Molecules/Dashboard/Step3WidgetCode";
import { useQueryClient } from "@tanstack/react-query";
import { useState } from "react";

interface DashboardFlowProps {
	onSetupComplete?: () => void;
}

export default function DashboardFlow({ onSetupComplete }: DashboardFlowProps) {
	const [currentStep, setCurrentStep] = useState(1);
	const queryClient = useQueryClient();

	const handleNext = () => {
		if (currentStep < 3) {
			setCurrentStep(currentStep + 1);
			window.scrollTo({ top: 0, behavior: "smooth" });
		}
	};

	const handleBack = () => {
		if (currentStep > 1) {
			setCurrentStep(currentStep - 1);
			window.scrollTo({ top: 0, behavior: "smooth" });
		}
	};

	const handleComplete = () => {
		// Invalidate widget query so the parent page re-renders and shows the dashboard
		queryClient.invalidateQueries({ queryKey: ["widget"] });
		// Tell the parent page to switch from wizard to dashboard
		onSetupComplete?.();
	};

	return (
		<div className="py-12 px-4">
			<div className="max-w-7xl mx-auto">
				{/* Step Content */}
				<div className="max-w-7xl mx-auto">
					<div className="bg-transparent">
						{currentStep === 1 && <Step1DataCollection onNext={handleNext} />}
						{currentStep === 2 && <Step2WidgetCustomization onBack={handleBack} onNext={handleNext} />}
						{currentStep === 3 && <Step3WidgetCode onBack={handleBack} onComplete={handleComplete} />}
					</div>
				</div>

				{/* Help Section */}
				<div className="mt-8 text-center">
					<p className="text-sm text-gray-600">
						Need help?{" "}
						<a href="/contact-us" className="text-blue-600 hover:text-blue-700 font-medium underline">
							Contact our support team
						</a>
					</p>
				</div>
			</div>
		</div>
	);
}
