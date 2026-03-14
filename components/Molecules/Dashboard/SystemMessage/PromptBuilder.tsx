"use client";

import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";
import { Check, Copy, Loader2, Sparkles, Wand2 } from "lucide-react";
import { useState } from "react";
import { toast } from "sonner";

// ─── Types ───────────────────────────────────────────────────────────────────

type Tone = "professional" | "friendly" | "formal" | "casual" | "happy";

interface PromptConfig {
	tone: Tone;
	businessContext: string;
	leadCapture: {
		email: boolean;
		name: boolean;
		phone: boolean;
	};
	behavior: {
		askClarifying: boolean;
		keepConcise: boolean;
		detailedExplanations: boolean;
		stayOnTopic: boolean;
	};
}

interface PromptBuilderProps {
	onUsePrompt: (prompt: string) => Promise<void> | void;
}

// ─── Data ─────────────────────────────────────────────────────────────────────

const TONES: { value: Tone; label: string; description: string; emoji: string }[] = [
	{ value: "professional", label: "Professional", description: "Polished, authoritative, business-ready", emoji: "💼" },
	{ value: "friendly", label: "Friendly", description: "Warm, approachable, conversational", emoji: "😊" },
	{ value: "formal", label: "Formal", description: "Structured, precise, reserved", emoji: "🎩" },
	{ value: "casual", label: "Casual", description: "Relaxed, natural, informal", emoji: "👋" },
	{ value: "happy", label: "Happy", description: "Upbeat, enthusiastic, positive", emoji: "✨" },
];

const DEFAULT_CONFIG: PromptConfig = {
	tone: "professional",
	businessContext: "",
	leadCapture: { email: false, name: false, phone: false },
	behavior: { askClarifying: false, keepConcise: true, detailedExplanations: false, stayOnTopic: true },
};

// ─── Sub-components ───────────────────────────────────────────────────────────

function SectionHeader({ label }: { label: string }) {
	return (
		<div className="flex items-center gap-3 mb-4">
			<span className="text-[16px] font-medium leading-6 text-[#202224] dark:text-white">{label}</span>
		</div>
	);
}

function Toggle({
	checked,
	onChange,
	label,
	description,
}: {
	checked: boolean;
	onChange: (v: boolean) => void;
	label: string;
	description?: string;
}) {
	return (
		<button
			type="button"
			onClick={() => onChange(!checked)}
			className={cn(
				"flex items-center justify-between w-full rounded-[5px] border px-3 py-3 text-left transition-all",
				checked
					? "border-[#ffa7649d] bg-[#FFA6641A] dark:bg-transparent"
					: "border-[0.5px] border-gray-200 dark:border-[#484848] bg-white dark:bg-[#121212] hover:bg-[#F3F4F8]",
			)}
		>
			<div className="flex flex-col justify-start gap-1">
				<span
					className={cn(
						"text-sm font-medium",
						checked ? "text-[#202224] dark:text-white" : "text-[#202224] dark:text-white",
					)}
				>
					{label}
				</span>
				{description && <span className="text-[12px] text-[#202224] dark:text-white/60">{description}</span>}
			</div>
			<div
				className={cn(
					"relative ml-4 flex-none h-5 w-9 rounded-full transition-colors duration-200",
					checked ? "bg-[#FFA664]" : "bg-[#E5E7EB] dark:bg-white/10",
				)}
			>
				<span
					className={cn(
						"absolute top-0.5 h-4 w-4 rounded-full bg-white shadow transition-transform duration-200",
						checked ? "translate-x-4" : "translate-x-0.5",
					)}
				/>
			</div>
		</button>
	);
}

// ─── Main Component ───────────────────────────────────────────────────────────

export default function PromptBuilder({ onUsePrompt }: PromptBuilderProps) {
	const [config, setConfig] = useState<PromptConfig>(DEFAULT_CONFIG);
	const [generatedPrompt, setGeneratedPrompt] = useState<string>("");
	const [copied, setCopied] = useState(false);
	const [isLoading, setIsLoading] = useState(false);
	const [isSaving, setIsSaving] = useState(false);

	const setTone = (tone: Tone) => setConfig((c) => ({ ...c, tone }));
	const setLeadCapture = (key: keyof PromptConfig["leadCapture"], val: boolean) =>
		setConfig((c) => ({ ...c, leadCapture: { ...c.leadCapture, [key]: val } }));
	const setBehavior = (key: keyof PromptConfig["behavior"], val: boolean) =>
		setConfig((c) => ({ ...c, behavior: { ...c.behavior, [key]: val } }));

	const handleGenerate = async () => {
		if (isLoading) return;
		setIsLoading(true);
		try {
			const res = await fetch("/api/prompt-builder/generate", {
				method: "POST",
				headers: { "Content-Type": "application/json" },
				body: JSON.stringify({ config }),
			});
			const data = await res.json();
			if (!res.ok) {
				toast.error(data.error || "Failed to generate prompt");
				return;
			}
			setGeneratedPrompt(data.prompt);
			toast.success("Prompt generated successfully");
		} catch {
			toast.error("Network error — please try again");
		} finally {
			setIsLoading(false);
		}
	};

	const handleCopy = async () => {
		if (!generatedPrompt) return;
		await navigator.clipboard.writeText(generatedPrompt);
		setCopied(true);
		toast.success("Prompt copied to clipboard");
		setTimeout(() => setCopied(false), 2000);
	};

	const handleUse = async () => {
		if (!generatedPrompt || isSaving) return;
		setIsSaving(true);
		try {
			await onUsePrompt(generatedPrompt);
		} finally {
			setIsSaving(false);
		}
	};

	return (
		<div className="flex flex-col gap-6">
			{/* ── Configuration Panel ─────────────────────────────────── */}
			<div className="rounded-[5px] border border-gray-200 dark:border-[#484848] bg-white dark:bg-[#0A0A0A] overflow-hidden">
				{/* Header */}
				<div className="flex items-center gap-4 px-5 py-4 border-b border-gray-200 dark:border-[#484848] bg-[#F3F4F8] dark:bg-white/2">
					<div className="flex gap-1.5 flex-none">
						<div className="h-2.5 w-2.5 rounded-full bg-[#FF5F56] shadow-[0_0_10px_rgba(255,95,86,0.2)]" />
						<div className="h-2.5 w-2.5 rounded-full bg-[#FFBD2E] shadow-[0_0_10px_rgba(255,189,46,0.2)]" />
						<div className="h-2.5 w-2.5 rounded-full bg-[#27C93F] shadow-[0_0_10px_rgba(39,201,63,0.2)]" />
					</div>
					<h3 className="text-base font-medium text-[#202224] dark:text-white">AI Prompt Builder</h3>
				</div>

				<div className="p-5 space-y-8">
					<div className="grid grid-cols-1 xl:grid-cols-2 gap-5">
						{/* Business context */}
						<div>
							<SectionHeader label="Business Context (Optional)" />
							<textarea
								value={config.businessContext}
								onChange={(e) => setConfig((c) => ({ ...c, businessContext: e.target.value }))}
								rows={11}
								placeholder="e.g. We sell handmade furniture. Our customers are homeowners looking for premium, custom pieces."
								className="w-full resize-none rounded-[10px] border border-gray-200 dark:border-[#484848] px-4 py-3 text-sm text-[#202224] dark:text-white/80 placeholder:text-[#202224] dark:placeholder:text-white/60 outline-none transition-colors focus:border-[#FFA66433] focus:bg-[#FFA6640A] focus:ring-[#FFA6641A]"
							/>
							<p className="mt-1.5 text-[12px] text-[#202224] dark:text-white/60">
								A brief description of your business helps the AI generate a more targeted prompt.
							</p>
						</div>

						{/* Tone */}
						<div>
							<SectionHeader label="Tone / Personality" />
							<div className="grid grid-cols-3 gap-2">
								{TONES.map(({ value, label, description, emoji }) => (
									<button
										key={value}
										type="button"
										onClick={() => setTone(value)}
										className={cn(
											"relative flex flex-col items-center gap-1.5 rounded-[10px] border px-2 py-3.5 text-center transition-all",
											config.tone === value
												? "border-[#FFA664] text-[#202224] dark:text-white"
												: "border-transparent bg-[#F3F4F8] dark:bg-[#1b1b1b] text-[#202224] dark:text-white hover:bg-[#E5E7EB] dark:hover:bg-[#252525]",
										)}
									>
										{config.tone === value && (
											<div className="absolute right-2 top-2 flex h-4 w-4 items-center justify-center rounded-full bg-[#FFA664] text-black">
												<Check className="h-2.5 w-2.5" strokeWidth={4} />
											</div>
										)}
										<span className="text-[26px] leading-none">{emoji}</span>
										<span className="text-base font-medium leading-none">{label}</span>
										<span className="text-[13px] opacity-80">{description}</span>
									</button>
								))}
							</div>
						</div>
					</div>

					<div className="grid grid-cols-1 xl:grid-cols-2 gap-5">
						{/* Lead Capture */}
						<div>
							<SectionHeader label="Lead Capture" />
							<div className="grid gap-2 sm:grid-cols-2">
								<Toggle
									checked={config.leadCapture.name}
									onChange={(v) => setLeadCapture("name", v)}
									label="Capture Name"
									description="Ask for visitor's name"
								/>
								<Toggle
									checked={config.leadCapture.email}
									onChange={(v) => setLeadCapture("email", v)}
									label="Capture Email"
									description="Ask for visitor's email"
								/>
								<Toggle
									checked={config.leadCapture.phone}
									onChange={(v) => setLeadCapture("phone", v)}
									label="Capture Phone"
									description="Ask for phone number"
								/>
							</div>
						</div>

						{/* Conversation Behavior */}
						<div>
							<SectionHeader label="Conversation Behavior" />
							<div className="grid gap-2 sm:grid-cols-2">
								<Toggle
									checked={config.behavior.askClarifying}
									onChange={(v) => setBehavior("askClarifying", v)}
									label="Ask clarifying questions"
									description="Confirm intent before answering"
								/>
								<Toggle
									checked={config.behavior.keepConcise}
									onChange={(v) => setBehavior("keepConcise", v)}
									label="Keep responses concise"
									description="Short, direct answers"
								/>
								<Toggle
									checked={config.behavior.detailedExplanations}
									onChange={(v) => setBehavior("detailedExplanations", v)}
									label="Provide detailed explanations"
									description="Thorough, in-depth answers"
								/>
								<Toggle
									checked={config.behavior.stayOnTopic}
									onChange={(v) => setBehavior("stayOnTopic", v)}
									label="Stay strictly on topic"
									description="Redirect off-topic messages"
								/>
							</div>
						</div>
					</div>
				</div>

				{/* Generate button row */}
				<div className="flex justify-center px-5 py-4 border-t border-gray-200 dark:border-[#484848] bg-[#F3F4F8] dark:bg-black/20">
					<Button
						onClick={handleGenerate}
						disabled={isLoading}
						className="gap-2 font-semibold bg-[#FFA664] text-black hover:bg-[#FFB87A]"
					>
						{isLoading ? (
							<>
								<Loader2 className="h-4 w-4 animate-spin" />
								Generating…
							</>
						) : (
							<>Create Prompt</>
						)}
					</Button>
				</div>
			</div>

			{/* ── Generated Prompt ──────────────────────────────────── */}
			{generatedPrompt ? (
				<div className="rounded-[5px] border border-gray-200 dark:border-[#484848] bg-white dark:bg-[#0A0A0A] overflow-hidden">
					<div className="flex items-center justify-between px-5 py-4 border-b border-gray-200 dark:border-[#484848]">
						<div className="flex items-center gap-2">
							<h3 className="text-base text-[#202224] dark:text-white">Generated System Prompt</h3>
							<span className="ml-1 rounded-full bg-[#FFA6641A] border border-[#FFA66433] px-3 py-1 text-[12px] font-medium text-[#FFA664]">
								AI Generated
							</span>
						</div>
						<div className="flex items-center gap-2">
							<Button
								variant="outline"
								size="sm"
								className="h-8 border-gray-200 dark:border-[#FFA66433] bg-white dark:bg-white/5 text-[#202224] dark:text-white hover:bg-[#F3F4F8] dark:hover:bg-white/10 gap-1.5"
								onClick={handleCopy}
							>
								{copied ? <Check className="h-3.5 w-3.5 text-green-400" /> : <Copy className="h-3.5 w-3.5" />}
								{copied ? "Copied" : "Copy Prompt"}
							</Button>
							<Button
								size="sm"
								className="h-8 bg-[#FFA664] text-black hover:bg-[#FFB87A] font-semibold gap-1.5"
								onClick={handleUse}
								disabled={isSaving}
							>
								{isSaving ? <Loader2 className="h-3.5 w-3.5 animate-spin" /> : <Check className="h-3.5 w-3.5" />}
								{isSaving ? "Saving…" : "Use This Prompt"}
							</Button>
						</div>
					</div>
					<div className="p-5">
						<pre className="whitespace-pre-wrap font-sans text-sm leading-relaxed text-[#202224]/80 dark:text-white/70 rounded[5px] bg-[#F3F4F8] dark:bg-black/40 max-h-80 overflow-y-auto custom-scrollbar">
							{generatedPrompt}
						</pre>
					</div>
				</div>
			) : isLoading ? (
				<div className="flex flex-col items-center justify-center gap-3 rounded-[5px] border border-[#FFA66422] bg-[#FFA6640A] py-12 text-sm">
					<Loader2 className="h-6 w-6 animate-spin text-[#FFA664]" />
					<span className="text-[#202224]/50 dark:text-white/40">Crafting your system prompt with AI…</span>
				</div>
			) : (
				<div className="flex flex-col items-center justify-center gap-2 rounded-[5px] border border-dashed border-gray-300 dark:border-white/10 bg-white dark:bg-white/1 py-10 text-sm text-[#202224]/50 dark:text-white/80">
					<Wand2 className="h-5 w-5 text-[#202224]/40 dark:text-white/10" />
					<span>
						Configure your options above, then click <span className="text-[#FFA664]">Create Prompt</span> to generate
					</span>
				</div>
			)}
		</div>
	);
}
