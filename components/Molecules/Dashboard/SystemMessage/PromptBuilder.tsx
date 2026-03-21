"use client";

import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";
import {
	BriefcaseBusiness,
	Check,
	ChevronRight,
	CircleHelp,
	Copy,
	FileText,
	Loader2,
	Mail,
	MessageSquareText,
	Phone,
	ScrollText,
	Sparkles,
	UserRound,
	Users,
	Wand2,
	type LucideIcon,
} from "lucide-react";
import { useState } from "react";
import { toast } from "sonner";

type Tone = "professional" | "friendly" | "formal" | "casual" | "happy";
type BuilderSection = "business" | "behavior" | "user";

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

const TONES: { value: Tone; label: string; description: string; emoji: string }[] = [
	{ value: "professional", label: "Professional", description: "Clear, polished, and business-ready", emoji: "💼" },
	{ value: "friendly", label: "Friendly", description: "Warm, approachable, and helpful", emoji: "😊" },
	{ value: "formal", label: "Formal", description: "Structured, precise, and reserved", emoji: "📋" },
	{ value: "casual", label: "Casual", description: "Relaxed, simple, and natural", emoji: "👋" },
	{ value: "happy", label: "Happy", description: "Upbeat, energetic, and positive", emoji: "✨" },
];

const TABS: {
	value: BuilderSection;
	label: string;
	icon: LucideIcon;
	badge?: (config: PromptConfig) => string | null;
}[] = [
	{
		value: "business",
		label: "Context & Tone",
		icon: FileText,
		badge: (c) => (c.businessContext.trim() ? "Ready" : null),
	},
	{
		value: "behavior",
		label: "Conversation Rules",
		icon: MessageSquareText,
		badge: (c) => {
			const n = Object.values(c.behavior).filter(Boolean).length;
			return n > 0 ? `${n} on` : null;
		},
	},
	{
		value: "user",
		label: "Lead Capture",
		icon: Users,
		badge: (c) => {
			const n = Object.values(c.leadCapture).filter(Boolean).length;
			return n > 0 ? `${n} on` : null;
		},
	},
];

const DEFAULT_CONFIG: PromptConfig = {
	tone: "professional",
	businessContext: "",
	leadCapture: { email: false, name: false, phone: false },
	behavior: { askClarifying: false, keepConcise: true, detailedExplanations: false, stayOnTopic: true },
};

function ToggleCard({
	checked,
	onChange,
	label,
	description,
	icon: Icon,
}: {
	checked: boolean;
	onChange: (value: boolean) => void;
	label: string;
	description: string;
	icon: LucideIcon;
}) {
	return (
		<button
			type="button"
			onClick={() => onChange(!checked)}
			aria-pressed={checked}
			className={cn(
				"flex w-full items-center justify-between gap-4 rounded-2xl border px-4 py-4 text-left transition-all",
				checked
					? "border-[#FFA664] bg-[#FFA66412] shadow-[0_8px_24px_rgba(255,166,100,0.10)]"
					: "border-gray-200 bg-white hover:border-[#FFA66466] hover:bg-[#FFF8F2] dark:border-[#2a2a2a] dark:bg-[#121212] dark:hover:bg-[#181818]",
			)}
		>
			<div className="flex items-center gap-3">
				<div
					className={cn(
						"flex h-9 w-9 flex-none items-center justify-center rounded-xl border",
						checked
							? "border-[#FFA66433] bg-[#FFA6641A] text-[#FFA664]"
							: "border-gray-200 bg-[#F3F4F8] text-[#202224]/60 dark:border-[#2a2a2a] dark:bg-[#1B1B1B] dark:text-white/60",
					)}
				>
					<Icon className="h-4 w-4" />
				</div>
				<div>
					<p className="text-sm font-medium text-[#202224] dark:text-white">{label}</p>
					<p className="text-xs leading-5 text-[#202224]/60 dark:text-white/50">{description}</p>
				</div>
			</div>

			<div
				className={cn(
					"relative flex h-6 w-11 flex-none rounded-full transition-colors duration-200",
					checked ? "bg-[#FFA664]" : "bg-gray-200 dark:bg-white/10",
				)}
			>
				<span
					className={cn(
						"absolute top-0.5 h-5 w-5 rounded-full bg-white shadow-sm transition-transform duration-200",
						checked ? "translate-x-5" : "translate-x-0.5",
					)}
				/>
			</div>
		</button>
	);
}

export default function PromptBuilder({ onUsePrompt }: PromptBuilderProps) {
	const [config, setConfig] = useState<PromptConfig>(DEFAULT_CONFIG);
	const [generatedPrompt, setGeneratedPrompt] = useState<string>("");
	const [copied, setCopied] = useState(false);
	const [isLoading, setIsLoading] = useState(false);
	const [isSaving, setIsSaving] = useState(false);
	const [activeSection, setActiveSection] = useState<BuilderSection>("business");
	const [generateCount, setGenerateCount] = useState(0);
	const [isSaved, setIsSaved] = useState(false);
	const MAX_GENERATES = 5;

	const setTone = (tone: Tone) => setConfig((c) => ({ ...c, tone }));
	const setLeadCapture = (key: keyof PromptConfig["leadCapture"], value: boolean) =>
		setConfig((c) => ({ ...c, leadCapture: { ...c.leadCapture, [key]: value } }));
	const setBehavior = (key: keyof PromptConfig["behavior"], value: boolean) =>
		setConfig((c) => ({ ...c, behavior: { ...c.behavior, [key]: value } }));

	const selectedLeadOptions = Object.values(config.leadCapture).filter(Boolean).length;
	const selectedBehaviorOptions = Object.values(config.behavior).filter(Boolean).length;
	const hasContext = config.businessContext.trim().length > 0;
	const selectedTone = TONES.find((t) => t.value === config.tone)!;

	const canGenerate = generateCount < MAX_GENERATES;
	const generatesLeft = MAX_GENERATES - generateCount;

	const handleGenerate = async () => {
		if (isLoading || !canGenerate) return;
		setIsLoading(true);
		try {
			const response = await fetch("/api/prompt-builder/generate", {
				method: "POST",
				headers: { "Content-Type": "application/json" },
				body: JSON.stringify({ config }),
			});
			const data = await response.json();
			if (!response.ok) {
				toast.error(data.error || "Failed to generate prompt");
				return;
			}
			setGeneratedPrompt(data.prompt);
			setGenerateCount((n) => n + 1);
			toast.success("Prompt generated successfully");
		} catch {
			toast.error("Network error. Please try again.");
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

	const goNext = () => {
		const order: BuilderSection[] = ["business", "behavior", "user"];
		const idx = order.indexOf(activeSection);
		if (idx < order.length - 1) setActiveSection(order[idx + 1]);
	};

	const isLastSection = activeSection === "user";

	return (
		<div className="grid gap-6 xl:grid-cols-[minmax(0,1fr)_380px]">
			{/* ── LEFT: Builder ── */}
			<div className="flex flex-col overflow-hidden rounded-[20px] border border-gray-200 bg-white shadow-[0_10px_35px_rgba(15,23,42,0.05)] dark:border-[#2a2a2a] dark:bg-[#0A0A0A]">
				{/* Tabs */}
				<div className="border-b border-gray-200 px-6 dark:border-[#2a2a2a]">
					<div className="flex gap-1">
						{TABS.map((tab, index) => {
							const Icon = tab.icon;
							const badge = tab.badge?.(config);
							const isActive = activeSection === tab.value;
							return (
								<button
									key={tab.value}
									type="button"
									onClick={() => setActiveSection(tab.value)}
									className={cn(
										"relative flex items-center gap-2 px-4 py-3.5 text-sm font-medium transition-colors",
										isActive
											? "text-[#FFA664] after:absolute after:bottom-0 after:left-0 after:right-0 after:h-0.5 after:rounded-full after:bg-[#FFA664]"
											: "text-[#202224]/60 hover:text-[#202224] dark:text-white/50 dark:hover:text-white/80",
									)}
								>
									<span
										className={cn(
											"flex h-5 w-5 items-center justify-center rounded-full text-[10px] font-bold",
											isActive
												? "bg-[#FFA664] text-black"
												: "bg-gray-100 text-[#202224]/50 dark:bg-[#1B1B1B] dark:text-white/40",
										)}
									>
										{index + 1}
									</span>
									<span className="hidden sm:inline">{tab.label}</span>
									{badge ? (
										<span className="hidden rounded-full bg-[#FFA66420] px-2 py-0.5 text-[10px] font-semibold text-[#FF8A33] sm:inline">
											{badge}
										</span>
									) : null}
								</button>
							);
						})}
					</div>
				</div>

				{/* Tab Content */}
				<div className="flex-1 p-6">
					{activeSection === "business" && (
						<div className="space-y-6">
							{/* Business Context */}
							<div className="space-y-3">
								<div>
									<label className="text-sm font-semibold text-[#202224] dark:text-white">
										Business Context
										<span className="ml-2 text-xs font-normal text-[#202224]/50 dark:text-white/40">(optional)</span>
									</label>
									<p className="mt-1 text-xs leading-5 text-[#202224]/60 dark:text-white/50">
										A short summary helps the AI tailor the prompt to your business.
									</p>
								</div>
								<textarea
									value={config.businessContext}
									onChange={(e) => setConfig((c) => ({ ...c, businessContext: e.target.value }))}
									rows={5}
									placeholder="e.g. We sell handmade furniture. Our customers are homeowners looking for premium, custom pieces."
									className="w-full resize-none rounded-2xl border border-gray-200 bg-[#FCFCFC] px-4 py-3 text-sm text-[#202224] outline-none transition-all placeholder:text-[#202224]/35 focus:border-[#FFA664] focus:bg-white dark:border-[#2a2a2a] dark:bg-[#101010] dark:text-white dark:placeholder:text-white/25 dark:focus:bg-[#141414]"
								/>
							</div>

							{/* Tone */}
							<div className="space-y-3">
								<div>
									<label className="text-sm font-semibold text-[#202224] dark:text-white">Tone & Personality</label>
									<p className="mt-1 text-xs leading-5 text-[#202224]/60 dark:text-white/50">
										Pick the voice that fits your brand.
									</p>
								</div>
								<div className="grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-5">
									{TONES.map(({ value, label, description, emoji }) => (
										<button
											key={value}
											type="button"
											onClick={() => setTone(value)}
											className={cn(
												"relative flex flex-col items-center gap-2 rounded-2xl border p-4 text-center transition-all",
												config.tone === value
													? "border-[#FFA664] bg-[#FFF8F2] shadow-[0_8px_24px_rgba(255,166,100,0.12)] dark:bg-[#1a120a]"
													: "border-gray-200 bg-white hover:border-[#FFA66466] hover:bg-[#FFF8F2] dark:border-[#2a2a2a] dark:bg-[#121212] dark:hover:bg-[#181818]",
											)}
										>
											{config.tone === value && (
												<span className="absolute right-2 top-2 flex h-5 w-5 items-center justify-center rounded-full bg-[#FFA664]">
													<Check className="h-3 w-3 text-black" strokeWidth={3} />
												</span>
											)}
											<span className="text-2xl">{emoji}</span>
											<div>
												<p className="text-xs font-semibold text-[#202224] dark:text-white">{label}</p>
												<p className="mt-0.5 text-[10px] leading-4 text-[#202224]/55 dark:text-white/45">
													{description}
												</p>
											</div>
										</button>
									))}
								</div>
							</div>
						</div>
					)}

					{activeSection === "behavior" && (
						<div className="space-y-4">
							<div>
								<h3 className="text-sm font-semibold text-[#202224] dark:text-white">Conversation Rules</h3>
								<p className="mt-1 text-xs leading-5 text-[#202224]/60 dark:text-white/50">
									Control how the assistant responds to your visitors.
								</p>
							</div>
							<div className="grid gap-3">
								<ToggleCard
									checked={config.behavior.askClarifying}
									onChange={(v) => setBehavior("askClarifying", v)}
									label="Ask clarifying questions"
									description="Confirm intent before answering unclear requests"
									icon={CircleHelp}
								/>
								<ToggleCard
									checked={config.behavior.keepConcise}
									onChange={(v) => setBehavior("keepConcise", v)}
									label="Keep responses concise"
									description="Short, direct answers over long explanations"
									icon={MessageSquareText}
								/>
								<ToggleCard
									checked={config.behavior.detailedExplanations}
									onChange={(v) => setBehavior("detailedExplanations", v)}
									label="Provide detailed explanations"
									description="Thorough, in-depth answers when visitors need context"
									icon={ScrollText}
								/>
								<ToggleCard
									checked={config.behavior.stayOnTopic}
									onChange={(v) => setBehavior("stayOnTopic", v)}
									label="Stay strictly on topic"
									description="Redirect off-topic messages back to business content"
									icon={BriefcaseBusiness}
								/>
							</div>
						</div>
					)}

					{activeSection === "user" && (
						<div className="space-y-4">
							<div>
								<h3 className="text-sm font-semibold text-[#202224] dark:text-white">Lead Capture</h3>
								<p className="mt-1 text-xs leading-5 text-[#202224]/60 dark:text-white/50">
									Choose what visitor details the assistant can collect.
								</p>
							</div>
							<div className="grid gap-3">
								<ToggleCard
									checked={config.leadCapture.name}
									onChange={(v) => setLeadCapture("name", v)}
									label="Capture name"
									description="Ask visitors for their name during the conversation"
									icon={UserRound}
								/>
								<ToggleCard
									checked={config.leadCapture.email}
									onChange={(v) => setLeadCapture("email", v)}
									label="Capture email"
									description="Request an email for follow-up after the chat"
									icon={Mail}
								/>
								<ToggleCard
									checked={config.leadCapture.phone}
									onChange={(v) => setLeadCapture("phone", v)}
									label="Capture phone"
									description="Collect a phone number for callbacks or sales outreach"
									icon={Phone}
								/>
							</div>
							<div className="rounded-2xl border border-dashed border-[#FFA66466] bg-[#FFF8F2] px-4 py-3 text-xs leading-6 text-[#202224]/70 dark:bg-[#15110d] dark:text-white/60">
								Tip: Asking for fewer details usually makes the conversation feel more natural for visitors.
							</div>
						</div>
					)}
				</div>

				{/* Footer nav */}
				<div className="border-t border-gray-200 px-6 py-4 dark:border-[#2a2a2a]">
					<div className="flex items-center justify-between gap-4">
						{/* Step dots */}
						<div className="flex items-center gap-2">
							{(["business", "behavior", "user"] as BuilderSection[]).map((s) => (
								<button
									key={s}
									type="button"
									onClick={() => setActiveSection(s)}
									className={cn(
										"h-2 rounded-full transition-all",
										activeSection === s ? "w-6 bg-[#FFA664]" : "w-2 bg-gray-200 dark:bg-white/15",
									)}
								/>
							))}
						</div>

						{isLastSection ? (
							<div className="flex items-center gap-3">
								{generateCount > 0 && (
									<span className="text-xs text-[#202224]/50 dark:text-white/40">
										{generatesLeft} / {MAX_GENERATES} left
									</span>
								)}
								<Button
									onClick={() => {
										if (generatedPrompt) {
											handleGenerate();
										} else {
											setIsSaved(true);
										}
									}}
									disabled={isLoading || !canGenerate || (isSaved && !generatedPrompt)}
									className="gap-2 rounded-xl bg-[#FFA664] px-6 text-black hover:bg-[#FFB87A] disabled:opacity-50 disabled:cursor-not-allowed"
								>
									{isLoading ? (
										<>
											<Loader2 className="h-4 w-4 animate-spin" />
											Generating...
										</>
									) : (
										<>
											<Sparkles className="h-4 w-4" />
											{generatedPrompt ? "Regenerate" : isSaved ? "Saved" : "Save & Continue"}
										</>
									)}
								</Button>
							</div>
						) : (
							<Button
								onClick={goNext}
								variant="outline"
								className="gap-2 rounded-xl border-gray-200 bg-white text-[#202224] hover:bg-gray-50 dark:border-[#2a2a2a] dark:bg-transparent dark:text-white dark:hover:bg-white/5"
							>
								Next step
								<ChevronRight className="h-4 w-4" />
							</Button>
						)}
					</div>
				</div>
			</div>

			{/* ── RIGHT: Generated Prompt ── */}
			<div className="xl:sticky xl:top-4 xl:self-start">
				<div className="overflow-hidden rounded-[20px] border border-gray-200 bg-white shadow-[0_10px_35px_rgba(15,23,42,0.05)] dark:border-[#2a2a2a] dark:bg-[#0A0A0A]">
					{/* Header */}
					<div className="border-b border-gray-200 px-5 py-4 dark:border-[#2a2a2a]">
						<div className="flex items-center justify-between gap-3">
							<div className="flex items-center gap-2.5">
								<div className="flex h-8 w-8 items-center justify-center rounded-lg bg-[#FFA66414]">
									<Wand2 className="h-4 w-4 text-[#FF8A33]" />
								</div>
								<div>
									<h2 className="text-base font-semibold text-[#202224] dark:text-white">Generated Prompt</h2>
									<p className="text-xs text-[#202224]/55 dark:text-white/45">Preview your AI system message</p>
								</div>
							</div>
							{generatedPrompt && (
								<Button
									variant="outline"
									size="sm"
									onClick={handleCopy}
									className="h-8 gap-1.5 rounded-xl border-gray-200 text-xs text-[#202224] hover:bg-gray-50 dark:border-[#2a2a2a] dark:text-white dark:hover:bg-white/5"
								>
									{copied ? <Check className="h-3.5 w-3.5 text-green-500" /> : <Copy className="h-3.5 w-3.5" />}
									{copied ? "Copied!" : "Copy"}
								</Button>
							)}
						</div>
					</div>

					{/* Config summary */}
					<div className="border-b border-gray-100 px-5 py-3 dark:border-[#1e1e1e]">
						<div className="flex flex-wrap gap-2">
							<span className="flex items-center gap-1 rounded-full bg-[#F3F4F8] px-3 py-1 text-[11px] font-medium text-[#202224] dark:bg-[#1B1B1B] dark:text-white/70">
								<span>{selectedTone.emoji}</span>
								{selectedTone.label}
							</span>
							<span
								className={cn(
									"rounded-full px-3 py-1 text-[11px] font-medium",
									selectedBehaviorOptions > 0
										? "bg-[#FFA66414] text-[#FF8A33]"
										: "bg-[#F3F4F8] text-[#202224]/50 dark:bg-[#1B1B1B] dark:text-white/40",
								)}
							>
								{selectedBehaviorOptions} rule{selectedBehaviorOptions !== 1 ? "s" : ""}
							</span>
							<span
								className={cn(
									"rounded-full px-3 py-1 text-[11px] font-medium",
									selectedLeadOptions > 0
										? "bg-[#FFA66414] text-[#FF8A33]"
										: "bg-[#F3F4F8] text-[#202224]/50 dark:bg-[#1B1B1B] dark:text-white/40",
								)}
							>
								{selectedLeadOptions} lead field{selectedLeadOptions !== 1 ? "s" : ""}
							</span>
							{hasContext && (
								<span className="rounded-full bg-[#FFA66414] px-3 py-1 text-[11px] font-medium text-[#FF8A33]">
									Context added
								</span>
							)}
						</div>
					</div>

					{/* Prompt area */}
					<div className="p-5">
						{generatedPrompt ? (
							<div className="space-y-4">
								<pre className="max-h-100 overflow-y-auto whitespace-pre-wrap rounded-2xl border border-gray-200 bg-[#FCFCFC] p-4 font-sans text-sm leading-7 text-[#202224]/80 dark:border-[#2a2a2a] dark:bg-[#0d0d0d] dark:text-white/70">
									{generatedPrompt}
								</pre>

								<div className="flex gap-2">
									<div className="flex flex-1 flex-col items-start gap-1">
										<Button
											onClick={handleGenerate}
											disabled={isLoading || !canGenerate}
											variant="outline"
											className="w-full gap-2 rounded-xl border-gray-200 text-sm text-[#202224] hover:bg-gray-50 dark:border-[#2a2a2a] dark:text-white dark:hover:bg-white/5 disabled:opacity-50 disabled:cursor-not-allowed"
										>
											{isLoading ? <Loader2 className="h-4 w-4 animate-spin" /> : <Sparkles className="h-4 w-4" />}
											{canGenerate ? "Regenerate" : "Limit reached"}
										</Button>
										<span className="text-[11px] text-[#202224]/45 dark:text-white/35">
											{generatesLeft} of {MAX_GENERATES} left
										</span>
									</div>
									<Button
										onClick={handleUse}
										disabled={isSaving}
										className="flex-1 gap-2 rounded-xl bg-[#FFA664] text-sm text-black hover:bg-[#FFB87A]"
									>
										{isSaving ? <Loader2 className="h-4 w-4 animate-spin" /> : <Check className="h-4 w-4" />}
										{isSaving ? "Saving..." : "Use This Prompt"}
									</Button>
								</div>
							</div>
						) : isLoading ? (
							<div className="flex min-h-70 flex-col items-center justify-center gap-3 rounded-2xl border border-[#FFA66433] bg-[#FFF8F2] text-center dark:bg-[#15110d]">
								<div className="relative">
									<div className="h-10 w-10 rounded-full border-2 border-[#FFA66433]" />
									<Loader2 className="absolute inset-0 m-auto h-6 w-6 animate-spin text-[#FFA664]" />
								</div>
								<div>
									<p className="text-sm font-medium text-[#202224] dark:text-white">Generating your prompt…</p>
									<p className="mt-1 text-xs text-[#202224]/55 dark:text-white/45">This usually takes a few seconds</p>
								</div>
							</div>
						) : (
							<div className="flex min-h-70 flex-col items-center justify-center gap-4 rounded-2xl border border-dashed border-gray-200 bg-[#FCFCFC] p-6 text-center dark:border-[#2a2a2a] dark:bg-[#0d0d0d]">
								<div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-[#FFA66414]">
									<Wand2 className="h-5 w-5 text-[#FF8A33]" />
								</div>
								<div className="space-y-1.5">
									<h3 className="text-sm font-semibold text-[#202224] dark:text-white">No prompt yet</h3>
									<p className="max-w-55 text-xs leading-5 text-[#202224]/60 dark:text-white/50">
										Fill in the builder on the left, then click <strong>Generate Prompt</strong> to preview your system
										message here.
									</p>
								</div>

								{/* Quick checklist */}
								<div className="w-full space-y-2 rounded-xl border border-gray-100 bg-white p-3 text-left dark:border-[#1e1e1e] dark:bg-[#111]">
									<p className="text-[10px] font-semibold uppercase tracking-widest text-[#202224]/40 dark:text-white/30">
										Checklist
									</p>
									<div className="space-y-1.5">
										<div className="flex items-center gap-2 text-xs text-[#202224]/70 dark:text-white/55">
											<span
												className={cn(
													"flex h-4 w-4 items-center justify-center rounded-full",
													hasContext ? "bg-[#FFA664]" : "bg-gray-200 dark:bg-[#2a2a2a]",
												)}
											>
												{hasContext && <Check className="h-2.5 w-2.5 text-black" strokeWidth={3} />}
											</span>
											Business context
										</div>
										<div className="flex items-center gap-2 text-xs text-[#202224]/70 dark:text-white/55">
											<span className="flex h-4 w-4 items-center justify-center rounded-full bg-[#FFA664]">
												<Check className="h-2.5 w-2.5 text-black" strokeWidth={3} />
											</span>
											Tone selected ({selectedTone.label})
										</div>
										<div className="flex items-center gap-2 text-xs text-[#202224]/70 dark:text-white/55">
											<span
												className={cn(
													"flex h-4 w-4 items-center justify-center rounded-full",
													selectedBehaviorOptions > 0 ? "bg-[#FFA664]" : "bg-gray-200 dark:bg-[#2a2a2a]",
												)}
											>
												{selectedBehaviorOptions > 0 && <Check className="h-2.5 w-2.5 text-black" strokeWidth={3} />}
											</span>
											{selectedBehaviorOptions} conversation rule{selectedBehaviorOptions !== 1 ? "s" : ""} set
										</div>
									</div>
								</div>

								<Button
									onClick={handleGenerate}
									disabled={isLoading || !canGenerate || !isSaved}
									className={`w-full gap-2 rounded-xl bg-[#FFA664] text-black hover:bg-[#FFB87A] disabled:opacity-50 disabled:cursor-not-allowed ${isSaved && !generatedPrompt ? "" : "pointer-events-auto! cursor-not-allowed!"}`}
								>
									<Sparkles className="h-4 w-4" />
									Generate Prompt
								</Button>
							</div>
						)}
					</div>
				</div>
			</div>
		</div>
	);
}
