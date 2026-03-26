"use client";

import DashboardFlow from "@/components/Organisms/Dashboard/DashboardFlow";
import OverviewPanel from "@/components/Organisms/Dashboard/panels/OverviewPanel";
import { useAuth } from "@/providers/AuthProvider";
import { useDashboard } from "@/providers/DashboardContext";
import { Loader2 } from "lucide-react";
import { useEffect, useState } from "react";

function OnboardingCompleteScreen({ onDone }: { onDone: () => void }) {
	useEffect(() => {
		const fadeTimer = setTimeout(() => {
			const el = document.getElementById("onboarding-complete-overlay");
			if (el) el.style.opacity = "0";
		}, 4000);
		const doneTimer = setTimeout(onDone, 5000);
		return () => {
			clearTimeout(fadeTimer);
			clearTimeout(doneTimer);
		};
	}, [onDone]);

	return (
		<div
			id="onboarding-complete-overlay"
			style={{
				position: "fixed",
				inset: 0,
				zIndex: 9999,
				background: "#07030a",
				display: "flex",
				flexDirection: "column",
				alignItems: "center",
				justifyContent: "center",
				transition: "opacity 1s ease",
				opacity: 1,
			}}
		>
			<style
				dangerouslySetInnerHTML={{
					__html: `
					@keyframes onb-scale-in {
						from { transform: scale(0.4); opacity: 0; }
						to { transform: scale(1); opacity: 1; }
					}
					@keyframes onb-fade-up {
						from { transform: translateY(24px); opacity: 0; }
						to { transform: translateY(0); opacity: 1; }
					}
					@keyframes onb-progress {
						from { width: 0%; }
						to { width: 100%; }
					}
					@keyframes onb-glow-pulse {
						0%, 100% { box-shadow: 0 0 32px rgba(121,8,251,0.45), 0 0 64px rgba(189,35,161,0.2); }
						50% { box-shadow: 0 0 48px rgba(121,8,251,0.7), 0 0 96px rgba(189,35,161,0.35); }
					}
					.onb-check {
						animation: onb-scale-in 0.7s cubic-bezier(0.175, 0.885, 0.32, 1.275) forwards,
						           onb-glow-pulse 2s ease-in-out 0.7s infinite;
					}
					.onb-title { animation: onb-fade-up 0.6s ease forwards 0.5s; opacity: 0; }
					.onb-subtitle { animation: onb-fade-up 0.6s ease forwards 0.9s; opacity: 0; }
					.onb-hint { animation: onb-fade-up 0.6s ease forwards 1.3s; opacity: 0; }
					.onb-bar { animation: onb-progress 5s linear forwards 0.2s; }
				`,
				}}
			/>

			{/* Glowing checkmark circle */}
			<div
				className="onb-check"
				style={{
					width: 96,
					height: 96,
					borderRadius: "50%",
					border: "2.5px solid #7908fb",
					display: "flex",
					alignItems: "center",
					justifyContent: "center",
					marginBottom: 32,
					background: "rgba(121,8,251,0.08)",
				}}
			>
				<svg width="44" height="44" viewBox="0 0 44 44" fill="none">
					<path
						d="M8 22L18 32L36 12"
						stroke="url(#onb-grad)"
						strokeWidth="3.5"
						strokeLinecap="round"
						strokeLinejoin="round"
					/>
					<defs>
						<linearGradient id="onb-grad" x1="8" y1="22" x2="36" y2="22" gradientUnits="userSpaceOnUse">
							<stop stopColor="#7908fb" />
							<stop offset="1" stopColor="#bd23a1" />
						</linearGradient>
					</defs>
				</svg>
			</div>

			<h1
				className="onb-title"
				style={{
					fontSize: 36,
					fontWeight: 700,
					color: "#ffffff",
					marginBottom: 12,
					textAlign: "center",
					letterSpacing: "-0.5px",
				}}
			>
				Onboarding Complete!
			</h1>

			<p
				className="onb-subtitle"
				style={{
					fontSize: 17,
					color: "rgba(255,255,255,0.55)",
					marginBottom: 48,
					textAlign: "center",
				}}
			>
				Your Witzo chat agent is ready to go live.
			</p>

			{/* Progress bar */}
			<div
				style={{
					width: 256,
					height: 3,
					background: "rgba(255,255,255,0.08)",
					borderRadius: 999,
					overflow: "hidden",
					marginBottom: 16,
				}}
			>
				<div
					className="onb-bar"
					style={{
						height: "100%",
						width: 0,
						background: "linear-gradient(90deg, #7908fb 0%, #bd23a1 60%, #fe4d3a 100%)",
						borderRadius: 999,
					}}
				/>
			</div>

			<p className="onb-hint" style={{ fontSize: 13, color: "rgba(255,255,255,0.3)" }}>
				Taking you to your dashboard...
			</p>
		</div>
	);
}

export default function DashboardPage() {
	const { user, isLoading } = useAuth();
	const { setShowSidebar } = useDashboard();
	const [showWizard, setShowWizard] = useState<boolean | null>(null);
	const [showCompletion, setShowCompletion] = useState(false);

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
					setShowCompletion(true);
				}}
			/>
		);
	}

	return (
		<>
			{showCompletion && <OnboardingCompleteScreen onDone={() => setShowCompletion(false)} />}
			<OverviewPanel />
		</>
	);
}
