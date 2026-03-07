"use client";

import Step1DataCollection from "@/components/Molecules/Dashboard/Step1DataCollection";
import Step2WidgetCustomization from "@/components/Molecules/Dashboard/Step2WidgetCustomization";
import Step3WidgetCode from "@/components/Molecules/Dashboard/Step3WidgetCode";
import { type ScrapeStatusSnapshot } from "@/components/Molecules/Dashboard/scrapePhase";
import DashboardImage1 from "@/components/Molecules/DashBoardImageSection/DashboardImage1";
// import DashboardImage2 from "@/components/Molecules/DashBoardImageSection/DashboardImage2";
import ShinyText from "@/components/ShinyText";
import { IMAGE_URLS } from "@/constants/images.constants";
import { useAuth } from "@/providers/AuthProvider";
import { useUpdateOnboarding } from "@/providers/onboarding";
import { useQueryClient } from "@tanstack/react-query";
import Image from "next/image";
import { useState } from "react";
import DashboardImage2 from "@/components/Molecules/DashBoardImageSection/DashboardImage2";
import DashboardImage3 from "@/components/Molecules/DashBoardImageSection/DashboardImage3";

interface DashboardFlowProps {
	onSetupComplete?: () => void;
	/** Step to start from (1–3). Used to resume after a page refresh. */
	initialStep?: number;
}

export default function DashboardFlow({ onSetupComplete, initialStep = 1 }: DashboardFlowProps) {
	const [currentStep, setCurrentStep] = useState<number>(Math.min(Math.max(initialStep, 1), 3));
	const [scrapeStatus, setScrapeStatus] = useState<ScrapeStatusSnapshot>({
		phase: "idle",
		progress: 0,
		isScraping: false,
		isTrainingDone: false,
	});
	const queryClient = useQueryClient();
	const { updateUser } = useAuth();
	const { mutate: markStep } = useUpdateOnboarding();

	const steps = [
		{
			number: 1,
			title: "Let's train your Witzo",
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
			title: "Get Your Embed Code",
			description: (
				<>
					Paste the embed code into your website, and Witzo will appear as a <br /> chatbot on your site.
				</>
			),
			completed: false,
		},
	];
	const activeStep = steps.find((s) => s.number === currentStep);

	const handleNext = () => {
		if (currentStep < 3) {
			// Persist step completion to backend (fire-and-forget; UI advances immediately)
			markStep(currentStep);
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

	// const handleStepClick = (stepNumber: number) => {
	// 	if (stepNumber <= currentStep) {
	// 		setCurrentStep(stepNumber);
	// 		window.scrollTo({ top: 0, behavior: "smooth" });
	// 	}
	// };

	const handleComplete = () => {
		// Mark step 3 done on backend — this also sets onboarding_completed = TRUE
		markStep(3, {
			onSuccess: (updatedUser) => {
				if (updatedUser) {
					updateUser({ onboardingCompleted: true, onboardingStep: 3 });
				}
				queryClient.invalidateQueries({ queryKey: ["widget"] });
				onSetupComplete?.();
			},
			onError: () => {
				// Even on error, let the user proceed to the dashboard
				queryClient.invalidateQueries({ queryKey: ["widget"] });
				onSetupComplete?.();
			},
		});
	};

	return (
		<div className={`${currentStep !== 2 ? "min-h-screen " : "h-screen overflow-auto"}  bg-black sm:py-6 sm:px-13`}>
			<div className=" flex flex-col xl:flex-row items-stretch border border-border-gray">
				<div
					className={`xl:w-6/12 relative w-full min-h-[600px] ${currentStep === 1 || currentStep === 3 ? "md:min-h-[91vh]" : "md:min-h-screen"} px-6 md:px-14 py-6 z-30`}
				>
					<div className="">
						<Image
							src={IMAGE_URLS.WITZO_WHITE_LOGO_V2}
							alt="Step 1 Data Collection"
							width={162}
							height={57}
							className="mb-6 -translate-x-4"
						/>

						<div className="mb-6">
							{activeStep && (
								<div className="mt-4">
									<ShinyText
										text={activeStep.title}
										className="font-bold section-title-h2 mb-1"
										color="#ffffff"
										shineColor="#8F8F8F"
										speed={3}
									/>
									<p className="text-white-60-opacity mt-1">{activeStep.description}</p>
								</div>
							)}
						</div>

						<div className="">
							<div className="bg-transparent">
								{currentStep === 1 && (
									<Step1DataCollection onNext={handleNext} mode="wizard" onScrapeStatusChange={setScrapeStatus} />
								)}
								{currentStep === 2 && (
									<Step2WidgetCustomization onBack={handleBack} onNext={handleNext} mode="wizard" />
								)}
								{currentStep === 3 && <Step3WidgetCode onBack={handleBack} onComplete={handleComplete} mode="wizard" />}
							</div>
						</div>
					</div>
				</div>

				{currentStep && (
					<div
						className={`xl:w-6/12 ${currentStep === 2 && "sticky h-full top-0"}
											 ${currentStep === 3 && "min-h-[80vh] md:min-h-[91vh] overflow-hidden"}
											  ${currentStep === 1 && "min-h-[80vh] md:min-h-[91vh] overflow-hidden"} w-full `}
					>
						{currentStep === 1 && <DashboardImage1 scrapeStatus={scrapeStatus} />}
						{currentStep === 2 && <DashboardImage2 />}
						{currentStep === 3 && <DashboardImage3 />}
					</div>
				)}
			</div>
		</div>
	);
}
