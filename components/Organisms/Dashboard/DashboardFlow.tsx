"use client";

import Step1DataCollection from "@/components/Molecules/Dashboard/Step1DataCollection";
import Step2WidgetCustomization from "@/components/Molecules/Dashboard/Step2WidgetCustomization";
import Step3WidgetCode from "@/components/Molecules/Dashboard/Step3WidgetCode";
import { IMAGE_URLS } from "@/constants/images.constants";
import { Code, Database, Palette } from "lucide-react";
import Image from "next/image";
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
		// Allow navigation to completed steps or current step
		if (stepNumber <= currentStep) {
			setCurrentStep(stepNumber);
			window.scrollTo({ top: 0, behavior: "smooth" });
		}
	};

	return (
		<div className="min-h-screen py-12 px-4 mt-20 flex">
			<div className="container">
				<div className="flex">
					<div className="w-6/12 pr-15">
						{/* Progress Steps */}
						<div className="mb-12">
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
								<div className="mt-6">
									<p className="font-bold section-title-h2 text-black">{activeStep.title}</p>
									<p className=" text-black mt-1">{activeStep.description}</p>
								</div>
							)}
						</div>

						{/* Step Content */}
						<div className="max-w-7xl mx-auto">
							<div className="bg-transparent">
								{currentStep === 1 && <Step1DataCollection onNext={handleNext} />}
								{currentStep === 2 && <Step2WidgetCustomization onBack={handleBack} onNext={handleNext} />}
								{currentStep === 3 && <Step3WidgetCode onBack={handleBack} />}
							</div>
						</div>
					</div>
					<div className="w-6/12 bg-gray-200 h-full">
						<Image
							src={IMAGE_URLS.CONVERSATION_FLOW_DESIGN}
							alt="Conversation Flow Design"
							width={500}
							height={500}
							className="h-full bg-cover"
						/>
					</div>
				</div>
			</div>
		</div>
	);
}
