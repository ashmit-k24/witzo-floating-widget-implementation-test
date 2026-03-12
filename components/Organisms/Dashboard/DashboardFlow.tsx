"use client";

import { type ScrapeStatusSnapshot } from "@/components/Molecules/Dashboard/scrapePhase";
import Step1DataCollection from "@/components/Molecules/Dashboard/Step1DataCollection";
import Step2WidgetCustomization from "@/components/Molecules/Dashboard/Step2WidgetCustomization";
import Step3WidgetCode from "@/components/Molecules/Dashboard/Step3WidgetCode";
import SystemMessagePanel from "@/components/Molecules/Dashboard/SystemMessage/SystemMessagePanel";
import DashboardImage1 from "@/components/Molecules/DashBoardImageSection/DashboardImage1";
import DashboardImage2 from "@/components/Molecules/DashBoardImageSection/DashboardImage2";
import DashboardImage3 from "@/components/Molecules/DashBoardImageSection/DashboardImage3";
import ShinyText from "@/components/ShinyText";
import { IMAGE_URLS } from "@/constants/images.constants";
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
	const { mutate: markStep } = useUpdateOnboarding();

	const steps = [
		{
			number: 1,
			title: "Let's train your Witzo",
			description:
				"Add your website link so Witzo can learn from your public pages, or upload your own FAQs and documents to train it manually.",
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
			completed: currentStep > 3,
		},
		{
			number: 4,
			title: "System Message Setup",
			completed: false,
		},
	];
	const activeStep = steps.find((step) => step.number === currentStep);
	const isSystemMessageStep = currentStep === 4;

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

	const handleEmbedComplete = () => {
		markStep(3, {
			onSuccess: (updatedUser) => {
				if (updatedUser) {
					updateUser({ onboardingStep: 3 });
				}
				queryClient.invalidateQueries({ queryKey: ["widget"] });
				setCurrentStep(4);
				window.scrollTo({ top: 0, behavior: "smooth" });
			},
			onError: () => {
				queryClient.invalidateQueries({ queryKey: ["widget"] });
				setCurrentStep(4);
				window.scrollTo({ top: 0, behavior: "smooth" });
			},
		});
	};

	return (
		<div className={`${currentStep === 2 ? "h-screen overflow-auto" : "min-h-screen"} bg-black sm:px-13 sm:py-6`}>
			<div
				className={`flex flex-col items-stretch border border-border-gray ${isSystemMessageStep ? "" : "lg:flex-row"}`}
			>
				<div
					className={cn(
						"relative z-30 w-full px-6 py-6 md:px-10",
						currentStep === 2 ? "md:min-h-screen" : "md:min-h-[91vh]",
						isSystemMessageStep ? "lg:w-full flex flex-col" : "lg:w-6/12 flex-none",
					)}
				>
					<Image
						src={IMAGE_URLS.WITZO_WHITE_LOGO_V2}
						alt="Witzo"
						width={162}
						height={57}
						className="mb-6 -translate-x-4"
					/>

					<div className="mb-6">
						{activeStep ? (
							<div className="mt-4">
								<ShinyText
									text={activeStep.title}
									className="section-title-h2 mb-1 font-bold"
									color="#ffffff"
									shineColor="#8F8F8F"
									speed={3}
								/>
								<p className="mt-1 text-white-60-opacity">{activeStep.description}</p>
							</div>
						) : null}
					</div>

					<div className={cn("bg-transparent", isSystemMessageStep && "flex-1 flex flex-col min-h-0")}>
						{currentStep === 1 ? (
							<Step1DataCollection onNext={handleNext} mode="wizard" onScrapeStatusChange={setScrapeStatus} />
						) : null}
						{currentStep === 2 ? (
							<Step2WidgetCustomization onBack={handleBack} onNext={handleNext} mode="wizard" />
						) : null}
						{currentStep === 3 ? (
							<Step3WidgetCode
								onBack={handleBack}
								onComplete={handleEmbedComplete}
								mode="wizard"
								completeLabel="Continue to System Message"
							/>
						) : null}
						{currentStep === 4 ? (
							<SystemMessagePanel mode="onboarding" onBack={handleBack} onContinue={onSetupComplete} />
						) : null}
					</div>
				</div>

				{!isSystemMessageStep ? (
					<div
						className={`w-full xl:w-6/12 ${currentStep === 2 ? "sticky top-0 h-full" : ""} ${
							currentStep === 1 || currentStep >= 3 ? "min-h-[80vh] overflow-hidden md:min-h-[91vh]" : ""
						}`}
					>
						{currentStep === 1 ? <DashboardImage1 scrapeStatus={scrapeStatus} /> : null}
						{currentStep === 2 ? <DashboardImage2 /> : null}
						{currentStep >= 3 ? <DashboardImage3 /> : null}
					</div>
				) : null}
			</div>
		</div>
	);
}
