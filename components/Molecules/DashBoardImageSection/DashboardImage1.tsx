"use client";

import {
	getScrapePhaseLabel,
	SCRAPE_PHASE_SEQUENCE,
	type ScrapeStatusSnapshot,
} from "@/components/Molecules/Dashboard/scrapePhase";
import { IMAGE_URLS } from "@/constants/images.constants";
import { Circle, LoaderCircle } from "lucide-react";
import Image from "next/image";
import { useEffect, useState } from "react";

interface DashboardImage1Props {
	scrapeStatus?: ScrapeStatusSnapshot;
}

const PHASE_INDEX: Record<ScrapeStatusSnapshot["phase"], number> = {
	idle: -1,
	starting: 0,
	crawling: 1,
	indexing: 2,
	finalizing: 3,
};

export default function DashboardImage1({ scrapeStatus }: DashboardImage1Props) {
	const phase = scrapeStatus?.phase ?? "idle";
	const progress = scrapeStatus?.progress ?? 0;
	const isScraping = scrapeStatus?.isScraping ?? false;
	const isTrainingDone = scrapeStatus?.isTrainingDone ?? false;
	const [showCompletedState, setShowCompletedState] = useState(false);

	useEffect(() => {
		if (isTrainingDone) {
			setShowCompletedState(true);
			return;
		}

		if (phase === "starting") {
			setShowCompletedState(false);
			return;
		}

		if (phase === "finalizing" && progress >= 100) {
			setShowCompletedState(true);
		}
	}, [isTrainingDone, phase, progress]);

	const activePhaseIndex = PHASE_INDEX[phase];
	const allCompleted = isTrainingDone || (showCompletedState && !isScraping);

	return (
		<div className="DashboardImage1 relative w-full h-full min-h-[80vh] md:min-h-[91vh] overflow-hidden">
			<style>{`
        @keyframes di1-fade-up {
          0% { opacity: 0; transform: translateY(12px); }
          100% { opacity: 1; transform: translateY(0); }
        }
        @keyframes di1-pulse {
          0%, 100% { transform: scale(1); opacity: 0.72; }
          50% { transform: scale(1.06); opacity: 1; }
        }
        @keyframes ring-scale-rotate {
          0% { transform: scale(0.95) rotate(0deg); }
          50% { transform: scale(1) rotate(180deg); }
          100% { transform: scale(0.95) rotate(360deg); }
        }
        @keyframes float-rotate {
          0% { transform: translateY(0px) scale(0.98); opacity: 0.7; }
          50% { transform: translateY(-8px) scale(1); opacity: 0.9;  }
          100% { transform: translateY(0px) scale(0.98); opacity: 0.7; }
        }
        .di1-anim-in { animation: di1-fade-up 1500ms cubic-bezier(.2,.8,.2,1) both; }
        .di1-pulse { animation: di1-pulse 1500ms ease-in-out infinite; }
        .ring-scale-rotate { animation: ring-scale-rotate 3s ease-in-out infinite; }
        .float-rotate { animation: float-rotate 6s ease-in-out infinite; }
      `}</style>

			<Image src={IMAGE_URLS.DASHBOARD_BG_ELEMENT} alt="Dashboard Background" fill priority className="object-cover" />
			<Image
				src={IMAGE_URLS.DASHBOARD_STEP_BG_ELEMENT}
				alt="Dashboard Background"
				fill
				priority
				className="float-rotate object-cover z-10 opacity-80"
			/>

			<div className="absolute inset-0 z-20 flex items-center justify-center px-6 py-16">
				<div className="di1-anim-in flex w-full max-w-[360px] flex-col items-center text-white">
					<div className="relative w-48 h-48 flex items-center justify-center">
						<Image
							src={IMAGE_URLS.WITZO_LOGO_GRADIENT_RING}
							alt="Dashboard Background"
							fill
							priority
							className="ring-scale-rotate object-contain"
						/>
						<Image
							src={IMAGE_URLS.WITZO_WHITE_LOGO}
							alt="Dashboard Logo"
							width={100}
							height={100}
							priority
							className="object-contain w-[48px] h-[48px] -mt-2 z-10"
						/>
					</div>

					<div className="w-full space-y-5">
						{SCRAPE_PHASE_SEQUENCE.map((phase, index) => {
							const isCompleted = allCompleted || index < activePhaseIndex;
							const isActive = !allCompleted && index === activePhaseIndex;

							return (
								<div key={phase} className="flex items-start relative left-[25%] gap-3">
									<div className="mt-0.5 shrink-0">
										{isCompleted ? (
											<svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 34 34" fill="none">
												<path
													d="M16.6908 3.09082C14.001 3.09082 11.3716 3.88845 9.13507 5.38283C6.89856 6.87722 5.15542 9.00125 4.12606 11.4863C3.09671 13.9714 2.82739 16.7059 3.35215 19.344C3.87691 21.9822 5.17218 24.4055 7.07417 26.3075C8.97617 28.2095 11.3995 29.5047 14.0376 30.0295C16.6757 30.5543 19.4102 30.2849 21.8953 29.2556C24.3804 28.2262 26.5044 26.4831 27.9988 24.2466C29.4932 22.0101 30.2908 19.3806 30.2908 16.6908C30.287 13.085 28.8529 9.62804 26.3033 7.07837C23.7536 4.5287 20.2966 3.09463 16.6908 3.09082ZM22.6617 14.2925L15.3387 21.6156C15.2415 21.7129 15.1261 21.79 14.9991 21.8427C14.8721 21.8953 14.736 21.9224 14.5985 21.9224C14.461 21.9224 14.3249 21.8953 14.1979 21.8427C14.0709 21.79 13.9555 21.7129 13.8584 21.6156L10.7199 18.4771C10.5236 18.2808 10.4133 18.0146 10.4133 17.737C10.4133 17.4594 10.5236 17.1931 10.7199 16.9968C10.9162 16.8005 11.1824 16.6902 11.4601 16.6902C11.7377 16.6902 12.0039 16.8005 12.2002 16.9968L14.5985 19.3964L21.1814 12.8122C21.2786 12.715 21.394 12.6379 21.521 12.5853C21.648 12.5327 21.7841 12.5056 21.9216 12.5056C22.0591 12.5056 22.1952 12.5327 22.3222 12.5853C22.4492 12.6379 22.5645 12.715 22.6617 12.8122C22.7589 12.9094 22.836 13.0248 22.8886 13.1518C22.9413 13.2788 22.9683 13.4149 22.9683 13.5524C22.9683 13.6898 22.9413 13.8259 22.8886 13.9529C22.836 14.0799 22.7589 14.1953 22.6617 14.2925Z"
													fill="#3DB54A"
												/>
											</svg>
										) : isActive ? (
											<LoaderCircle className="di1-pulse h-6 w-6 animate-spin text-[#F6E27A]" />
										) : (
											<Circle className="h-6 w-6 text-white/40" />
										)}
									</div>
									<div>
										<p className={`text-[16px] leading-7 ${isCompleted || isActive ? "text-white" : "text-white/52"}`}>
											{phase === "finalizing" && allCompleted ? "Completed" : getScrapePhaseLabel(phase)}
										</p>
										{isActive && phase === "indexing" ? (
											<p className="mt-1 max-w-[230px] text-xs leading-5 text-white/55">
												Processing can take up to 2 minutes. Please wait, it will be worth it.
											</p>
										) : null}
									</div>
								</div>
							);
						})}
					</div>
				</div>
			</div>
		</div>
	);
}
