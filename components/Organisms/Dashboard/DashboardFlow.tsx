"use client";

import Step1DataCollection from "@/components/Molecules/Dashboard/Step1DataCollection";
import Step2WidgetCustomization from "@/components/Molecules/Dashboard/Step2WidgetCustomization";
import Step3WidgetCode from "@/components/Molecules/Dashboard/Step3WidgetCode";
import { CheckCircle2, Code, Database, Palette } from "lucide-react";
import { useState } from "react";

export default function DashboardFlow() {
	const [currentStep, setCurrentStep] = useState(1);

	const steps = [
		{
			number: 1,
			title: "Collect Data",
			description: "Scrape websites & upload documents",
			icon: Database,
			completed: currentStep > 1,
		},
		{
			number: 2,
			title: "Customize Widget",
			description: "Design your chatbot widget",
			icon: Palette,
			completed: currentStep > 2,
		},
		{
			number: 3,
			title: "Deploy",
			description: "Get your widget code",
			icon: Code,
			completed: false,
		},
	];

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
		// Allow navigation to completed steps or current step
		if (stepNumber <= currentStep) {
			setCurrentStep(stepNumber);
			window.scrollTo({ top: 0, behavior: "smooth" });
		}
	};

	return (
		<div className="min-h-screen bg-gradient-to-br from-gray-50 to-gray-100 py-12 px-4 mt-20">
			<div className="max-w-7xl mx-auto">
				{/* Progress Steps */}
				<div className="mb-12">
					<div className="flex items-center justify-between max-w-4xl mx-auto">
						{steps.map((step, index) => {
							const StepIcon = step.icon;
							const isActive = currentStep === step.number;
							const isCompleted = step.completed;
							const isClickable = step.number <= currentStep;

							return (
								<div key={step.number} className="flex-1 relative">
									{/* Line connecting steps */}
									{index < steps.length - 1 && (
										<div className="absolute top-8 left-1/2 w-full h-1 -z-10">
											<div
												className={`h-full transition-all duration-500 ${
													isCompleted ? "bg-green-500" : isActive ? "bg-blue-500 w-1/2" : "bg-gray-300"
												}`}
											/>
										</div>
									)}

									{/* Step Circle */}
									<div
										className={`flex flex-col items-center ${isClickable ? "cursor-pointer" : "cursor-not-allowed"}`}
										onClick={() => isClickable && handleStepClick(step.number)}
									>
										<div
											className={`
                        w-16 h-16 rounded-full flex items-center justify-center transition-all duration-300 shadow-lg mb-3
                        ${
													isCompleted
														? "bg-green-500 text-white scale-100"
														: isActive
															? "bg-gradient-to-r from-blue-600 to-purple-600 text-white scale-110 ring-4 ring-blue-200"
															: "bg-gray-200 text-gray-500"
												}
                        ${isClickable ? "hover:scale-105" : ""}
                      `}
										>
											{isCompleted ? <CheckCircle2 className="w-8 h-8" /> : <StepIcon className="w-7 h-7" />}
										</div>

										<div className="text-center">
											<p
												className={`font-bold text-sm transition-colors ${
													isActive ? "text-blue-600" : isCompleted ? "text-green-600" : "text-gray-500"
												}`}
											>
												{step.title}
											</p>
											<p className="text-xs text-gray-500 mt-1 hidden sm:block">{step.description}</p>
										</div>
									</div>
								</div>
							);
						})}
					</div>
				</div>

				{/* Step Content */}
				<div className="max-w-7xl mx-auto">
					<div className="bg-transparent">
						{currentStep === 1 && <Step1DataCollection onNext={handleNext} />}
						{currentStep === 2 && <Step2WidgetCustomization onBack={handleBack} onNext={handleNext} />}
						{currentStep === 3 && <Step3WidgetCode onBack={handleBack} />}
					</div>
				</div>

				{/* Tab Navigation (Alternative navigation at bottom) */}
				<div className="mt-12 bg-white rounded-2xl shadow-lg border border-gray-200 p-4">
					<div className="flex items-center justify-center gap-2">
						{steps.map((step) => {
							const isActive = currentStep === step.number;
							const isCompleted = step.completed;
							const isClickable = step.number <= currentStep;

							return (
								<button
									key={step.number}
									onClick={() => isClickable && handleStepClick(step.number)}
									disabled={!isClickable}
									className={`
                    px-6 py-3 rounded-lg font-medium transition-all duration-200 flex items-center gap-2
                    ${
											isActive
												? "bg-gradient-to-r from-blue-600 to-purple-600 text-white shadow-lg scale-105"
												: isCompleted
													? "bg-green-50 text-green-700 border border-green-200 hover:bg-green-100"
													: "bg-gray-100 text-gray-500 border border-gray-200"
										}
                    ${isClickable ? "cursor-pointer hover:scale-105" : "cursor-not-allowed opacity-50"}
                  `}
								>
									{isCompleted && <CheckCircle2 className="w-4 h-4" />}
									<span className="hidden sm:inline">{step.title}</span>
									<span className="sm:hidden">{step.number}</span>
								</button>
							);
						})}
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
