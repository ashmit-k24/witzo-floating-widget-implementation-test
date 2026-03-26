"use client";

import { type ScrapeStatusSnapshot } from "@/components/Molecules/Dashboard/scrapePhase";
import Step1DataCollection from "@/components/Molecules/Dashboard/Step1DataCollection";
import Step2WidgetCustomization from "@/components/Molecules/Dashboard/Step2WidgetCustomization";
import Step3WidgetCode from "@/components/Molecules/Dashboard/Step3WidgetCode";
import SystemMessagePanel from "@/components/Molecules/Dashboard/SystemMessage/SystemMessagePanel";
import DashboardImage2 from "@/components/Molecules/DashBoardImageSection/DashboardImage2";
import DashboardImage3 from "@/components/Molecules/DashBoardImageSection/DashboardImage3";
import ShinyText from "@/components/ShinyText";
import { IMAGE_URLS } from "@/constants/images.constants";
import { clearOnboardingTransientState } from "@/lib/clientSessionCleanup";
import { cn } from "@/lib/utils";
import { useAuth } from "@/providers/AuthProvider";
import { useUpdateOnboarding } from "@/providers/onboarding";
import { useQueryClient } from "@tanstack/react-query";
import Image from "next/image";
import { useState } from "react";

interface DashboardFlowProps {
	onSetupComplete?: () => void;
	initialStep?: number;
}

export default function DashboardFlow({ onSetupComplete, initialStep = 1 }: DashboardFlowProps) {
	const [currentStep, setCurrentStep] = useState<number>(Math.min(Math.max(initialStep, 1), 4));
	const [scrapeStatus, setScrapeStatus] = useState<ScrapeStatusSnapshot>({
		phase: "idle",
		progress: 0,
		isScraping: false,
		isTrainingDone: false,
	});
	const queryClient = useQueryClient();
	const { updateUser } = useAuth();
	const { mutate: markStep, mutateAsync: markStepAsync } = useUpdateOnboarding();

	const steps = [
		{
			number: 1,
			title: "Let's train your AI Agent",
			description: "Add your website link so your AI Agent can learn from your public pages.",
			completed: currentStep > 1,
		},
		{
			number: 2,
			title: "Customize Widget",
			description: "Design your Chat agent widget to match your brand and website style.",
			completed: currentStep > 2,
		},
		{
			number: 3,
			title: "System Message Setup",
			description: "Define your chatbot's personality and behavior with a custom system prompt.",
			completed: currentStep > 3,
		},
		{
			number: 4,
			title: "Get Your Embed Code",
			description: (
				<>
					Paste the embed code into your website, and Witzo will appear as a <br /> chatbot on your site.
				</>
			),
			completed: false,
		},
	];
	const activeStep = steps.find((step) => step.number === currentStep);
	const isSystemMessageStep = currentStep === 3;

	const handleNext = () => {
		if (currentStep < 4) {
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

	const handleEmbedComplete = async () => {
		try {
			const updatedUser = await markStepAsync(4);
			if (updatedUser) {
				updateUser({
					onboardingStep: 4,
					onboardingCompleted: updatedUser.onboardingCompleted ?? true,
				});
			}
		} catch {
			// proceed to completion even if the API call fails
		} finally {
			clearOnboardingTransientState();
			queryClient.invalidateQueries({ queryKey: ["widget"] });
			onSetupComplete?.();
		}
	};

	const isStep1 = currentStep === 1;

	return (
		<div
			className={cn(currentStep === 2 ? "h-screen overflow-auto" : "min-h-screen", "bg-no-repeat bg-cover bg-center")}
			style={{ backgroundImage: `url(${IMAGE_URLS.STEP_BG})` }}
			data-lenis-prevent
		>
			<div className={`flex flex-col items-stretch ${isSystemMessageStep ? "" : "lg:flex-row"}`}>
				<div
					className={cn(
						"relative z-30 w-full px-6 py-6 md:px-10",
						currentStep === 2 ? "md:min-h-screen" : "md:min-h-[91vh]",
						isSystemMessageStep || isStep1 ? "lg:w-full flex flex-col" : "lg:w-6/12 flex-none",
						isStep1 && "flex items-center justify-center",
					)}
				>
					{/* Logo — pinned top-left on step 1 */}
					<div className={cn(isStep1 ? "absolute top-6 left-6 md:left-10" : "")}>
						<Image
							src={IMAGE_URLS.BLACK_LOGO}
							alt="Witzo"
							width={162}
							height={57}
							className={cn("mb-6 -translate-x-4", isStep1 && "mb-0 translate-x-0")}
						/>
					</div>

					{isStep1 ? (
						/* Step 1: centered URL input, no right panel */
						<div className="w-full max-w-2xl flex flex-col gap-6">
							<div>
								<ShinyText
									text={activeStep?.title ?? ""}
									className="section-title-h2 mb-1 font-bold"
									color="#000000"
									shineColor="#000001"
									speed={3}
								/>
								<p className="mt-1 text-black">{activeStep?.description}</p>
							</div>
							<Step1DataCollection onNext={handleNext} mode="wizard" onScrapeStatusChange={setScrapeStatus} />
						</div>
					) : (
						<>
							<div className="mb-6">
								{activeStep ? (
									<div className="mt-4">
										<ShinyText
											text={activeStep.title}
											className="section-title-h2 mb-1 font-bold"
											color="#000000"
											shineColor="#000001"
											speed={3}
										/>
										<p className="mt-1 text-black">{activeStep.description}</p>
									</div>
								) : null}
							</div>

							<div className={cn("bg-transparent", isSystemMessageStep && "flex-1 flex flex-col min-h-0")}>
								{currentStep === 2 ? (
									<Step2WidgetCustomization onBack={handleBack} onNext={handleNext} mode="wizard" />
								) : null}
								{currentStep === 3 ? (
									<SystemMessagePanel mode="onboarding" onBack={handleBack} onContinue={handleNext} />
								) : null}
								{currentStep === 4 ? (
									<Step3WidgetCode
										onBack={handleBack}
										onComplete={handleEmbedComplete}
										mode="wizard"
										completeLabel="Complete Setup"
									/>
								) : null}
							</div>
						</>
					)}
				</div>

				{!isSystemMessageStep && !isStep1 ? (
					<div
						className={`w-full xl:w-6/12 ${currentStep === 2 ? "sticky top-0 h-full" : ""} ${
							currentStep >= 3 ? "min-h-[80vh] overflow-hidden md:min-h-screen" : ""
						}`}
					>
						{currentStep === 2 ? <DashboardImage2 /> : null}
						{currentStep >= 3 ? <DashboardImage3 /> : null}
					</div>
				) : null}
			</div>
		</div>
	);
}
