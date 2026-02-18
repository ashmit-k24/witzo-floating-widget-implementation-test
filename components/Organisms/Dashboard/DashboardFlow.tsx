"use client";

import Step1DataCollection from "@/components/Molecules/Dashboard/Step1DataCollection";
import Step2WidgetCustomization from "@/components/Molecules/Dashboard/Step2WidgetCustomization";
import Step3WidgetCode from "@/components/Molecules/Dashboard/Step3WidgetCode";
import DashboardImage1 from "@/components/Molecules/DashBoardImageSection/DashboardImage1";
// import DashboardImage2 from "@/components/Molecules/DashBoardImageSection/DashboardImage2";
import ShinyText from "@/components/ShinyText";
import { IMAGE_URLS } from "@/constants/images.constants";
import { useQueryClient } from "@tanstack/react-query";
import Image from "next/image";
import { useState } from "react";

interface DashboardFlowProps {
	onSetupComplete?: () => void;
}

export default function DashboardFlow({ onSetupComplete }: DashboardFlowProps) {
	const [currentStep, setCurrentStep] = useState(1);
	const queryClient = useQueryClient();

	const steps = [
		{
			number: 1,
			title: "Let’s train your Witzo",
			description:
				"Add your website link so Noupe can learn from your public pages, or upload your own FAQs and documents to train it manually.",
			completed: currentStep > 1,
		},
		{
			number: 2,
			title: "Customize Widget",
			description: "Design your chatbot widget to match your brand and website style.",
			completed: currentStep > 2,
		},
		{
			number: 3,
			title: "Deploy",
			description: "Copy your widget code and add it to your website.",
			completed: false,
		},
	];
	const activeStep = steps.find((s) => s.number === currentStep);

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

	const handleStepClick = (stepNumber: number) => {
		if (stepNumber <= currentStep) {
			setCurrentStep(stepNumber);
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
		<div className="min-h-screen">
			<div className="min-h-screen flex flex-col xl:flex-row items-stretch">
				<div className={`${currentStep !== 2 ? "xl:w-6/12" : "xl:w-12/12"} w-full min-h-screen px-4 pb-12 pt-10`}>
					<div className="container">
						<Image
							src={IMAGE_URLS.WITZO_LOGO_TEXT}
							alt="Step 1 Data Collection"
							width={162}
							height={57}
							className="mb-12 -translate-x-4"
						/>
						<div className="pr-15">
							<div className="mb-8">
								<div className="w-5/12">
									<div className="flex items-center gap-4">
										{steps.map((step) => {
											const isActive = currentStep === step.number;
											const isCompleted = step.completed;
											const isClickable = step.number <= currentStep;

											return (
												<div key={step.number} className="flex-1">
													<div
														className={`h-1 rounded-full overflow-hidden ${isClickable ? "cursor-pointer" : "cursor-not-allowed"}`}
														onClick={() => isClickable && handleStepClick(step.number)}
													>
														<div className="h-full bg-gray-300" />
														<div
															className={`-mt-1 h-1 transition-all duration-500 ${isCompleted ? "w-full" : isActive ? "w-full" : "w-0"}`}
															style={{
																background: "linear-gradient(90deg, #f97316 0%, #a855f7 100%)",
															}}
														/>
													</div>
												</div>
											);
										})}
									</div>
								</div>

								{activeStep && (
									<div className="mt-4">
										<ShinyText
											text={activeStep.title}
											className="font-bold section-title-h2 mb-1"
											color="#202020"
											shineColor="#8F8F8F"
											speed={3}
										/>
										<p className="text-black mt-1">{activeStep.description}</p>
									</div>
								)}
							</div>

							<div className="max-w-7xl mx-auto">
								<div className="bg-transparent">
									{currentStep === 1 && <Step1DataCollection onNext={handleNext} mode="wizard" />}
									{currentStep === 2 && (
										<Step2WidgetCustomization onBack={handleBack} onNext={handleNext} mode="wizard" />
									)}
									{currentStep === 3 && (
										<Step3WidgetCode onBack={handleBack} onComplete={handleComplete} mode="wizard" />
									)}
								</div>
							</div>
						</div>
					</div>
				</div>

				{currentStep !== 2 && (
					<div className="xl:w-6/12 w-full min-h-screen overflow-hidden">
						{currentStep === 1 && <DashboardImage1 />}
					</div>
				)}
			</div>
		</div>
	);
}
