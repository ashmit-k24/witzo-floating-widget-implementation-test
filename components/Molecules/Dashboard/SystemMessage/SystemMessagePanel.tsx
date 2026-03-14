"use client";

import ShinyText from "@/components/ShinyText";
import { Button } from "@/components/ui/button";
import { Textarea } from "@/components/ui/textarea";
import { cn } from "@/lib/utils";
import { useAuth } from "@/providers/AuthProvider";
import {
	SYSTEM_MESSAGE_MAX_LENGTH,
	useCompleteSystemMessageSetup,
	useSaveCustomSystemMessage,
	useSystemMessage,
	useUseDefaultSystemMessage,
} from "@/providers/systemMessage";
import { AlertTriangle, ArrowLeft, Loader2, PencilLine, RotateCcw, Save, Sparkles, Wand2 } from "lucide-react";
import { useEffect, useMemo, useState } from "react";
import { toast } from "sonner";
import PromptBuilder from "./PromptBuilder";

type SystemMessagePanelProps = {
	mode: "onboarding" | "dashboard";
	onBack?: () => void;
	onContinue?: () => void;
};

function useUnsavedChangesGuard(enabled: boolean) {
	useEffect(() => {
		if (!enabled) {
			return;
		}

		const handleBeforeUnload = (event: BeforeUnloadEvent) => {
			event.preventDefault();
			event.returnValue = "";
		};

		const handleDocumentClick = (event: MouseEvent) => {
			const target = event.target as HTMLElement | null;
			const anchor = target?.closest("a");
			if (!anchor?.href) {
				return;
			}

			if (anchor.target === "_blank" || event.ctrlKey || event.metaKey || event.shiftKey || event.altKey) {
				return;
			}

			const shouldLeave = window.confirm("You have unsaved system message changes. Leave this page?");
			if (!shouldLeave) {
				event.preventDefault();
				event.stopPropagation();
			}
		};

		window.addEventListener("beforeunload", handleBeforeUnload);
		document.addEventListener("click", handleDocumentClick, true);

		return () => {
			window.removeEventListener("beforeunload", handleBeforeUnload);
			document.removeEventListener("click", handleDocumentClick, true);
		};
	}, [enabled]);
}

export default function SystemMessagePanel({ mode, onBack, onContinue }: SystemMessagePanelProps) {
	const { user, updateUser } = useAuth();
	const { data: settings, isLoading, isError, refetch } = useSystemMessage();
	const saveCustomMutation = useSaveCustomSystemMessage();
	const useDefaultMutation = useUseDefaultSystemMessage();
	const completeMutation = useCompleteSystemMessageSetup();
	const [draft, setDraft] = useState("");
	const [savedDraft, setSavedDraft] = useState("");
	const [isEditing, setIsEditing] = useState(mode === "onboarding");
	const [canContinue, setCanContinue] = useState(false);
	const [activeTab, setActiveTab] = useState<"builder" | "manual">(mode === "onboarding" ? "builder" : "manual");

	useEffect(() => {
		if (!settings) {
			return;
		}

		const initialDraft = settings.useDefaultSystemMessage
			? settings.platformDefaultSystemMessage
			: (settings.customSystemMessage ?? settings.effectiveSystemMessage);
		setDraft(initialDraft);
		setSavedDraft(initialDraft);
		setCanContinue(mode === "dashboard" ? false : settings.systemMessageConfigured);
		setIsEditing(mode === "onboarding");
	}, [mode, settings]);

	const normalizedDraft = draft.trim();
	const isBusy = saveCustomMutation.isPending || useDefaultMutation.isPending || completeMutation.isPending;
	const isCustomDraft = settings ? normalizedDraft !== settings.platformDefaultSystemMessage.trim() : false;
	const hasUnsavedChanges = draft !== savedDraft;
	const canSaveCustom =
		normalizedDraft.length > 0 &&
		normalizedDraft.length <= SYSTEM_MESSAGE_MAX_LENGTH &&
		isCustomDraft &&
		hasUnsavedChanges &&
		!isBusy;
	const currentModeLabel = settings?.mode === "custom" ? "Custom" : "Default";
	const isOnboarding = mode === "onboarding";
	// const helperText = useMemo(() => {
	// 	if (!settings) return "";
	// 	if (settings.mode === "custom") {
	// 		return "Using your saved custom instructions.";
	// 	}
	// 	return "Using the platform default instructions.";
	// }, [settings]);

	useUnsavedChangesGuard(hasUnsavedChanges);

	const handleUseGeneratedPrompt = async (prompt: string): Promise<void> => {
		if (mode === "onboarding") {
			try {
				const result = await saveCustomMutation.mutateAsync({
					systemMessage: prompt,
					completeOnboarding: true,
				});
				const nextDraft = result.data?.customSystemMessage ?? prompt.trim();
				applySuccessfulUpdate(result.user, nextDraft);
				toast.success("System message saved");
				onContinue?.();
			} catch (error) {
				toast.error(error instanceof Error ? error.message : "Failed to save system message");
			}
		} else {
			setDraft(prompt);
			setActiveTab("manual");
			setIsEditing(true);
		}
	};

	const applySuccessfulUpdate = (nextUser?: typeof user, nextDraft?: string) => {
		if (nextUser) {
			updateUser(nextUser);
		}
		if (typeof nextDraft === "string") {
			setDraft(nextDraft);
			setSavedDraft(nextDraft);
		}
		setCanContinue(mode === "onboarding");
		if (mode === "dashboard") {
			setIsEditing(false);
		}
	};

	const handleSaveCustom = async (completeOnboarding: boolean) => {
		try {
			const result = await saveCustomMutation.mutateAsync({
				systemMessage: draft,
				completeOnboarding,
			});
			const nextDraft = result.data?.customSystemMessage ?? normalizedDraft;
			applySuccessfulUpdate(result.user, nextDraft);
			toast.success("Custom system message saved");
		} catch (error) {
			toast.error(error instanceof Error ? error.message : "Failed to save custom system message");
		}
	};

	const handleUseDefault = async (completeOnboarding: boolean) => {
		try {
			const result = await useDefaultMutation.mutateAsync({
				completeOnboarding,
			});
			const nextDraft = result.data?.platformDefaultSystemMessage ?? settings?.platformDefaultSystemMessage ?? "";
			applySuccessfulUpdate(result.user, nextDraft);
			toast.success("Default system message enabled");
		} catch (error) {
			toast.error(error instanceof Error ? error.message : "Failed to switch to the default system message");
		}
	};

	const handleContinue = async () => {
		if (!onContinue) {
			return;
		}

		if (mode === "onboarding" && settings && !settings.systemMessageConfigured) {
			if (!isCustomDraft) {
				await handleUseDefault(true);
				onContinue();
				return;
			}

			toast.error("Save your custom system message before continuing.");
			return;
		}

		if (user?.onboardingCompleted) {
			onContinue();
			return;
		}

		try {
			const result = await completeMutation.mutateAsync();
			applySuccessfulUpdate(result.user, draft);
			onContinue();
		} catch (error) {
			toast.error(error instanceof Error ? error.message : "Failed to continue to the dashboard");
		}
	};

	if (isLoading) {
		return (
			<div className="flex h-[400px] items-center justify-center">
				<Loader2 className="h-8 w-8 animate-spin text-[#FFA664]" />
			</div>
		);
	}

	if (isError || !settings) {
		return (
			<div className="rounded-xl border border-red-500/20 bg-red-500/5 p-6 text-sm">
				<div className="flex items-center gap-3 font-medium text-red-200">
					<AlertTriangle className="h-5 w-5" />
					Unable to load system message settings.
				</div>
				<Button
					variant="outline"
					className="mt-4 border-red-500/30 text-red-200 hover:bg-red-500/10"
					onClick={() => refetch()}
				>
					Retry
				</Button>
			</div>
		);
	}

	return (
		<div className="flex flex-col gap-6 min-h-[600px]">
			{/* Header Info */}
			{/* <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
				<div className="space-y-2">
					<div className="flex items-center gap-3">
						<div className="flex items-center gap-2 rounded-full bg-[#FFA6641C] border border-[#FFA66433] px-3 pt-1 pb-0.5 text-[10px] font-bold uppercase tracking-wider text-[#FFA664]">
							{currentModeLabel}
						</div>
						<span className="text-xs text-white-60-opacity">{helperText}</span>
					</div>
					<p className="text-sm leading-relaxed text-white-60-opacity">
						Define your assistant&apos;s behavior, tone, and boundaries before it processes your website content.
					</p>
				</div>
			</div> */}

			{/* Tab Switcher */}
			<div className="flex gap-1 rounded-lg border border-gray-200 dark:border-[#484848] bg-[#F3F4F8] dark:bg-white/[0.02] p-1 w-fit">
				<button
					type="button"
					onClick={() => setActiveTab("builder")}
					className={cn(
						"flex items-center gap-2 rounded-lg px-5 py-2.5 text-sm font-medium transition-all",
						activeTab === "builder"
							? "bg-[#FFA664] text-black"
							: "text-[#202224]/60 dark:text-white/60 hover:text-[#202224] dark:hover:text-white cursor-pointer",
					)}
				>
					{/* <Wand2 className="h-3.5 w-3.5" /> */}
					Prompt Builder
				</button>
				<button
					type="button"
					onClick={() => setActiveTab("manual")}
					className={cn(
						"flex items-center gap-2 rounded-lg px-5 py-2.5 text-sm font-medium transition-all",
						activeTab === "manual"
							? "bg-[#FFA664] text-black shadow"
							: "text-[#202224]/60 dark:text-white/60 hover:text-[#202224] dark:hover:text-white cursor-pointer",
					)}
				>
					{/* <PencilLine className="h-3.5 w-3.5" /> */}
					Manual Editor
				</button>
			</div>

			{/* Prompt Builder Tab */}
			{activeTab === "builder" ? <PromptBuilder onUsePrompt={handleUseGeneratedPrompt} /> : null}

			{/* Manual Editor Tab */}
			{activeTab === "manual" ? (
				<>
					<div className="grid gap-6 lg:grid-cols-2">
						{/* Current / Custom Instructions Panel */}
						<div className="flex flex-col rounded-[5px] border border-gray-200 dark:border-[#484848] bg-white dark:bg-[#0A0A0A] overflow-hidden">
							<div className="flex items-center justify-between px-5 py-4 border-b border-gray-200 dark:border-[#202026] bg-[#F3F4F8] dark:bg-white/[0.02]">
								<div className="flex items-center gap-4">
									<div className="flex gap-1.5 flex-none">
										<div className="h-2.5 w-2.5 rounded-full bg-[#FF5F56] shadow-[0_0_10px_rgba(255,95,86,0.2)]" />
										<div className="h-2.5 w-2.5 rounded-full bg-[#FFBD2E] shadow-[0_0_10px_rgba(255,189,46,0.2)]" />
										<div className="h-2.5 w-2.5 rounded-full bg-[#27C93F] shadow-[0_0_10px_rgba(39,201,63,0.2)]" />
									</div>
									<h3 className="text-base font-medium text-[#202224] dark:text-white">Current Instructions</h3>
								</div>
								{mode === "dashboard" && !isEditing ? (
									<Button
										variant="outline"
										size="sm"
										className="h-8 border-gray-200 dark:border-[#202026] bg-white dark:bg-white/5 text-[#202224] dark:text-white hover:bg-[#F3F4F8] dark:hover:bg-white/10"
										onClick={() => setIsEditing(true)}
									>
										<PencilLine className="h-3.5 w-3.5" />
										Edit
									</Button>
								) : null}
							</div>

							<div className="flex-1 flex flex-col p-5 min-h-0">
								{mode === "dashboard" && !isEditing ? (
									<div className="flex-1 overflow-y-auto whitespace-pre-wrap rounded-xl border border-gray-200 dark:border-[#202026] bg-[#F3F4F8] dark:bg-black/40 p-5 text-sm leading-relaxed text-[#202224]/80 dark:text-white-60-opacity custom-scrollbar">
										{settings.effectiveSystemMessage}
									</div>
								) : (
									<div className="flex-1 flex flex-col min-h-0 gap-3">
										<Textarea
											value={draft}
											onChange={(event) => setDraft(event.target.value)}
											maxLength={SYSTEM_MESSAGE_MAX_LENGTH}
											className={cn(
												"flex-1 resize-none border-gray-200 dark:border-[#202026] bg-[#F3F4F8] dark:bg-black/40 p-5 text-sm leading-relaxed text-[#202224] dark:text-white placeholder:text-[#202224]/40 dark:placeholder:text-white/20 focus:border-[#FFA66433] focus:ring-[#FFA6641A] transition-all custom-scrollbar",
												isOnboarding ? "min-h-[300px]" : "min-h-[200px]",
											)}
											placeholder="Describe how your AI should behave..."
										/>
										<div className="flex items-center justify-between px-1">
											<span className="text-[10px] text-[#202224] dark:text-white/80 uppercase tracking-widest font-medium">
												Changes apply to future responses
											</span>
											<span
												className={cn(
													"text-[10px] font-mono",
													normalizedDraft.length > SYSTEM_MESSAGE_MAX_LENGTH * 0.9
														? "text-[#F74945] dark:text-orange-400"
														: "text-[#202224] dark:text-white/80",
												)}
											>
												{normalizedDraft.length.toLocaleString()} / {SYSTEM_MESSAGE_MAX_LENGTH.toLocaleString()}
											</span>
										</div>
									</div>
								)}
							</div>
						</div>

						{/* Platform Default Panel */}
						<div className="flex flex-col rounded-[5px] border border-gray-200 dark:border-[#202026] bg-white dark:bg-[#08070e] overflow-hidden opacity-90">
							<div className="flex items-center gap-4 px-5 py-4 border-b border-gray-200 dark:border-[#202026] bg-[#F3F4F8] dark:bg-white/[0.02]">
								<div className="flex gap-1.5 flex-none">
									<div className="h-2.5 w-2.5 rounded-full bg-[#FF5F56]/30" />
									<div className="h-2.5 w-2.5 rounded-full bg-[#FFBD2E]/30" />
									<div className="h-2.5 w-2.5 rounded-full bg-[#27C93F]/30" />
								</div>
								<h3 className="text-base font-medium text-[#202224] dark:text-white-60-opacity">Platform Default</h3>
							</div>
							<div className="flex-1 p-5 overflow-hidden">
								<div className="h-full overflow-y-auto whitespace-pre-wrap rounded-xl border border-gray-200 dark:border-[#202026] bg-[#F3F4F8] dark:bg-black/40 p-5 text-sm leading-relaxed text-[#202224]/50 dark:text-white/40 italic custom-scrollbar">
									{settings.platformDefaultSystemMessage}
								</div>
							</div>
							<div className="px-5 py-3 bg-[#E5E7EB] dark:bg-black/20">
								<p className="text-[10px] text-[#202224] dark:text-white/80 uppercase tracking-widest leading-none">
									Automatically updated by platform
								</p>
							</div>
						</div>
					</div>

					{/* Action Buttons */}
					<div className="flex flex-col lg:flex-row flex-wrap items-center gap-4 pt-2">
						{mode === "onboarding" ? (
							<>
								<Button
									variant="outline"
									className="border-white/15 text-white"
									disabled={isBusy || (settings.mode === "default" && !hasUnsavedChanges)}
									onClick={() => handleUseDefault(true)}
								>
									{useDefaultMutation.isPending ? (
										<Loader2 className="h-4 w-4 animate-spin" />
									) : (
										<RotateCcw className="h-4 w-4" />
									)}
									Keep Default System Message
								</Button>
								<Button variant="default" disabled={!canSaveCustom} onClick={() => handleSaveCustom(true)}>
									{saveCustomMutation.isPending ? (
										<Loader2 className="h-4 w-4 animate-spin" />
									) : (
										<Save className="h-4 w-4" />
									)}
									Save Custom Message
								</Button>
								<Button
									variant="default"
									disabled={isBusy || (Boolean(settings) && isCustomDraft && !settings.systemMessageConfigured)}
									onClick={handleContinue}
								>
									Continue to Dashboard
								</Button>
							</>
						) : isEditing ? (
							<>
								<Button
									variant="premium"
									size="lg"
									className={`h-12 !px-10 ${!canSaveCustom ? "!opacity-100 !pointer-events-auto !cursor-not-allowed" : ""}`}
									disabled={!canSaveCustom}
									onClick={() => handleSaveCustom(false)}
								>
									{saveCustomMutation.isPending ? (
										<Loader2 className="h-4 w-4 animate-spin" />
									) : (
										<Save className="h-4 w-4" />
									)}
									Save
								</Button>
								<Button
									variant="premium"
									className="h-12 !px-10 border border-[#222222] dark:border-[#202026] bg-white dark:bg-white/5 text-[#222222] dark:text-white hover:bg-[#222222] hover:text-white dark:hover:bg-white/10"
									disabled={isBusy}
									onClick={() => {
										setDraft(savedDraft);
										setIsEditing(false);
										toast.message("Unsaved changes discarded");
									}}
								>
									Cancel
								</Button>
								<Button
									variant="outline"
									className="h-12 border border-[#222222] dark:border-[#202026] bg-white dark:bg-white/5 text-[#222222] dark:text-white hover:bg-[#222222] hover:text-white dark:hover:bg-white/10 px-6 ml-auto"
									disabled={isBusy || settings.mode === "default"}
									onClick={() => handleUseDefault(false)}
								>
									{useDefaultMutation.isPending ? (
										<Loader2 className="h-4 w-4 animate-spin" />
									) : (
										<RotateCcw className="h-4 w-4" />
									)}
									Use Default System Message
								</Button>
							</>
						) : (
							<Button
								variant="outline"
								className="h-12 border border-[#222222] dark:border-[#202026] bg-white dark:bg-white/5 text-[#222222] dark:text-white hover:bg-[#222222] hover:text-white dark:hover:bg-white/10 px-6 ml-auto"
								disabled={isBusy || settings.mode === "default"}
								onClick={() => handleUseDefault(false)}
							>
								{useDefaultMutation.isPending ? (
									<Loader2 className="h-4 w-4 animate-spin" />
								) : (
									<RotateCcw className="h-4 w-4" />
								)}
								Use Default System Message
							</Button>
						)}
					</div>
				</>
			) : null}

			<style>{`
				.custom-scrollbar::-webkit-scrollbar {
					width: 6px;
				}
				.custom-scrollbar::-webkit-scrollbar-track {
					background: transparent;
				}
				.custom-scrollbar::-webkit-scrollbar-thumb {
					background: #202026;
					border-radius: 10px;
				}
				.custom-scrollbar::-webkit-scrollbar-thumb:hover {
					background: #303036;
				}
			`}</style>
		</div>
	);
}
