"use client";

import { Button } from "@/components/ui/button";
import { Textarea } from "@/components/ui/textarea";
import { useAuth } from "@/providers/AuthProvider";
import {
	SYSTEM_MESSAGE_MAX_LENGTH,
	useCompleteSystemMessageSetup,
	useSaveCustomSystemMessage,
	useSystemMessage,
	useUseDefaultSystemMessage,
} from "@/providers/systemMessage";
import { AlertTriangle, Loader2, PencilLine, RotateCcw, Save } from "lucide-react";
import { useEffect, useMemo, useState } from "react";
import { toast } from "sonner";

type SystemMessagePanelProps = {
	mode: "onboarding" | "dashboard";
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

export default function SystemMessagePanel({ mode, onContinue }: SystemMessagePanelProps) {
	const { user, updateUser } = useAuth();
	const { data: settings, isLoading, isError, refetch } = useSystemMessage();
	const saveCustomMutation = useSaveCustomSystemMessage();
	const useDefaultMutation = useUseDefaultSystemMessage();
	const completeMutation = useCompleteSystemMessageSetup();
	const [draft, setDraft] = useState("");
	const [savedDraft, setSavedDraft] = useState("");
	const [isEditing, setIsEditing] = useState(mode === "onboarding");
	const [canContinue, setCanContinue] = useState(false);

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
	const helperText = useMemo(() => {
		if (!settings) return "";
		if (settings.mode === "custom") {
			return "Your chatbot is currently using your saved custom instructions.";
		}
		return "Your chatbot is currently using the platform default instructions.";
	}, [settings]);

	useUnsavedChangesGuard(hasUnsavedChanges);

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
			<div className="flex min-h-[320px] items-center justify-center">
				<Loader2 className="h-7 w-7 animate-spin text-white" />
			</div>
		);
	}

	if (isError || !settings) {
		return (
			<div className="rounded-[6px] border border-red-500/30 bg-red-500/10 p-4 text-sm text-red-100">
				<div className="flex items-center gap-2 font-medium">
					<AlertTriangle className="h-4 w-4" />
					Unable to load system message settings.
				</div>
				<Button variant="outline" className="mt-4 border-red-200 text-red-100" onClick={() => refetch()}>
					Retry
				</Button>
			</div>
		);
	}

	return (
		<div className="space-y-6">
			<div className="space-y-3">
				<div className="flex flex-wrap items-center gap-3">
					<span className="rounded-full border border-[#df4f73]/40 bg-[#df4f73]/10 px-3 py-1 text-xs font-semibold uppercase tracking-[0.14em] text-[#ffb0c5]">
						{currentModeLabel}
					</span>
					<span className="text-sm text-white/55">{helperText}</span>
				</div>
				<p className="max-w-3xl text-sm leading-6 text-white/70">
					The system message defines your assistant&apos;s baseline behavior, tone, and boundaries before it answers
					visitors using your scraped website content.
				</p>
			</div>

			<div className="grid gap-5 xl:grid-cols-[minmax(0,1.05fr)_minmax(320px,0.95fr)]">
				<div className="rounded-[6px] border border-white/10 bg-white/[0.03] p-4">
					<div className="mb-3 flex items-center justify-between gap-3">
						<div>
							<h3 className="text-lg font-medium text-white">Current Instructions</h3>
							<p className="text-sm text-white/50">
								Changes take effect for future chatbot responses immediately after save.
							</p>
						</div>
						{mode === "dashboard" && !isEditing ? (
							<Button variant="outline" className="border-white/15 text-white" onClick={() => setIsEditing(true)}>
								<PencilLine className="h-4 w-4" />
								Edit
							</Button>
						) : null}
					</div>

					{mode === "dashboard" && !isEditing ? (
						<div className="min-h-[320px] whitespace-pre-wrap rounded-[6px] border border-white/10 bg-black/20 p-4 text-sm leading-6 text-white/80">
							{settings.effectiveSystemMessage}
						</div>
					) : (
						<>
							<Textarea
								value={draft}
								onChange={(event) => setDraft(event.target.value)}
								maxLength={SYSTEM_MESSAGE_MAX_LENGTH}
								rows={16}
								className={`border-white/10 bg-black/20 text-white placeholder:text-white/35 ${
									isOnboarding
										? "min-h-[420px] resize-y overflow-y-auto [field-sizing:fixed]"
										: "min-h-[320px] resize-y overflow-y-auto [field-sizing:fixed]"
								}`}
								placeholder="Add the instructions your AI should follow..."
							/>
							<div className="mt-2 flex items-center justify-between gap-3 text-xs text-white/45">
								<span>Whitespace is trimmed before saving. Line breaks are preserved.</span>
								<span>
									{normalizedDraft.length}/{SYSTEM_MESSAGE_MAX_LENGTH}
								</span>
							</div>
						</>
					)}
				</div>

				<div className="rounded-[6px] border border-white/10 bg-white/[0.03] p-4">
					<h3 className="text-lg font-medium text-white">Platform Default</h3>
					<p className="mt-1 text-sm text-white/50">
						Users on default mode automatically inherit future platform updates to this message.
					</p>
					<div className="mt-4 min-h-[320px] whitespace-pre-wrap rounded-[6px] border border-white/10 bg-black/20 p-4 text-sm leading-6 text-white/72">
						{settings.platformDefaultSystemMessage}
					</div>
				</div>
			</div>

			<div className="flex flex-wrap items-center gap-3">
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
						<Button variant="default" disabled={!canSaveCustom} onClick={() => handleSaveCustom(false)}>
							{saveCustomMutation.isPending ? (
								<Loader2 className="h-4 w-4 animate-spin" />
							) : (
								<Save className="h-4 w-4" />
							)}
							Save
						</Button>
						<Button
							variant="outline"
							className="border-white/15 text-white"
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
							className="border-white/15 text-white"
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
						className="border-white/15 text-white"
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
		</div>
	);
}
