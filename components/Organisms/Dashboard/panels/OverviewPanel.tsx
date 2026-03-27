"use client";

import ScrapeProgressCard from "@/components/Molecules/Dashboard/ScrapeProgressCard";
import { Input } from "@/components/ui/input";
import { getActiveScrapeSessionJob, getPersistedPendingScrapeUrl } from "@/lib/scrapeSessionState";
import { useOverviewAnalytics } from "@/providers/overview";
import { useFetchScrapeProgress, useFetchSources } from "@/providers/webScraper";
import { useWidget } from "@/providers/widget";
import { useLeads } from "@/providers/leads";
import {
	BarChart3,
	Blocks,
	ChartScatter,
	Clock3,
	Copy,
	Database,
	Loader2,
	MessageCircle,
	Star,
	ThumbsDown,
	ThumbsUp,
	TvMinimalPlay,
	Users,
	Zap,
} from "lucide-react";
import Link from "next/link";
import { ReactNode } from "react";
import { toast } from "sonner";
import SidebarToggle from "../SidebarToggle";
import AreaActivityChart from "../charts/AreaActivityChart";

function formatDate(dateString: string) {
	const date = new Date(dateString);
	if (Number.isNaN(date.getTime())) return "-";
	return date.toLocaleDateString(undefined, {
		month: "short",
		day: "numeric",
	});
}

function MetricCard({
	title,
	value,
	description,
	icon,
	accentClass,
	href,
}: {
	title: string;
	value: string | number;
	description?: string;
	icon: ReactNode;
	accentClass: string;
	href?: string;
}) {
	const content = (
		<div className="flex items-start justify-between gap-3">
			<div className="w-full">
				<p className="text-[16px] w-full md:w-[70%] text-base font-medium dark:text-[#FFFFFF]">{title}</p>
				<p className="text-[28px] font-bold dark:text-[#FFFFFF]">{value}</p>
				{description ? (
					<p className="text-[14px] !mb-0 font-light text-base dark:text-[#FFFFFF]/60">{description}</p>
				) : null}
			</div>
			<div className={`rounded-xl absolute top-4 right-4 p-1.5 xl:p-2.5 ${accentClass}`}>{icon}</div>
		</div>
	);

	if (href) {
		return (
			<Link
				href={href}
				className="block rounded-[5px] bg-[#F3F4F8] dark:bg-[#121212] relative p-4 cursor-pointer border border-transparent hover:border-black/5 dark:hover:border-white/10"
			>
				{content}
			</Link>
		);
	}

	return <div className="rounded-[5px] bg-[#F3F4F8] dark:bg-[#121212] relative p-4 transition-shadow">{content}</div>;
}

export default function OverviewPanel() {
	const { data: widget } = useWidget();
	const { data: analytics, isLoading, isError } = useOverviewAnalytics();
	const { data: sourcesData } = useFetchSources();
	const { data: leadsData } = useLeads({ limit: 1 });
	const sessionScrapeJob = getActiveScrapeSessionJob();
	const sessionProgressJobId =
		sessionScrapeJob &&
		(sessionScrapeJob.mode === "scrape" || sessionScrapeJob.mode === "retrain") &&
		sessionScrapeJob.jobId !== "session-pending"
			? sessionScrapeJob.jobId
			: null;
	const pendingScrapeUrl =
		getPersistedPendingScrapeUrl() ??
		(sessionScrapeJob?.mode === "scrape" || sessionScrapeJob?.mode === "retrain" ? sessionScrapeJob?.url : null) ??
		null;
	const hasKnowledgeSourcesFromSources = Boolean(
		(sourcesData?.websites?.length ?? 0) > 0 || (sourcesData?.documents?.length ?? 0) > 0,
	);
	const shouldFetchScrapeProgress = Boolean(
		analytics &&
		(analytics.knowledgeBase.totalPages || 0) === 0 &&
		(analytics.knowledgeBase.totalDocuments || 0) === 0 &&
		!hasKnowledgeSourcesFromSources,
	);
	const { data: scrapeProgress } = useFetchScrapeProgress(
		sessionProgressJobId,
		Boolean(shouldFetchScrapeProgress && sessionProgressJobId),
	);
	const { data: latestScrapeProgress } = useFetchScrapeProgress(
		undefined,
		shouldFetchScrapeProgress && !sessionProgressJobId,
	);

	const copyToClipboard = async (value: string, label: string) => {
		try {
			await navigator.clipboard.writeText(value);
			toast.success(`${label} copied`);
		} catch {
			toast.error(`Failed to copy ${label.toLowerCase()}`);
		}
	};

	if (isLoading) {
		return (
			<div className="flex items-center justify-center min-h-[60vh]">
				<Loader2 className="h-8 w-8 animate-spin text-blue-600" />
			</div>
		);
	}

	if (isError || !analytics) {
		return (
			<div className="px-10 space-y-6 pt-6 pb-10 bg-linear-to-r from-[#F4F4FF] to-[#FFF1F9]">
				<div className="max-w-7xl mx-auto rounded-2xl border border-red-100 bg-red-50 p-4 text-sm text-red-700">
					Failed to load overview analytics.
				</div>
			</div>
		);
	}

	const {
		widget: widgetStats,
		conversations,
		knowledgeBase,
		sessionInsights,
		ratings = { totalRatings: 0, thumbsUp: 0, thumbsDown: 0, positiveRate: 0 },
		activityLast7Days,
	} = analytics;
	const embedScriptSnippet = widget?.embedScriptUrl ? `<script src="${widget.embedScriptUrl}"></script>` : "";
	const isInstalled = widget?.installationStatus === "installed";
	const installedLabel = isInstalled ? "Installed" : "Not Installed";
	const installedDescription =
		isInstalled && widget?.installedDomain
			? `Live on ${widget.installedDomain}`
			: "Widget not installed on your website";
	const isEnterprisePlan = conversations.planType === "enterprise";
	const remainingLabel = isEnterprisePlan ? "Unlimited" : (conversations.conversationsRemaining ?? "Custom");
	const usageProgressPercent = isEnterprisePlan
		? 100
		: Math.min(100, (conversations.conversationsUsed / Math.max(1, conversations.conversationsLimit || 1)) * 100);
	const usageProgressColorClass = isEnterprisePlan
		? "bg-linear-to-r from-[#6B0CDE] to-[#F74945]"
		: conversations.isAtLimit
			? "bg-red-500"
			: conversations.isApproachingLimit
				? "bg-amber-500"
				: "bg-linear-to-r from-[#6B0CDE] to-[#F74945]";
	const hasKnowledgeSources =
		knowledgeBase.totalPages > 0 || knowledgeBase.totalDocuments > 0 || hasKnowledgeSourcesFromSources;
	const resolvedScrapeProgress = scrapeProgress ?? latestScrapeProgress ?? null;
	const activeScrapeProgress =
		resolvedScrapeProgress &&
		(resolvedScrapeProgress.mode === "scrape" || resolvedScrapeProgress.mode === "retrain") &&
		["pending", "in_progress"].includes(resolvedScrapeProgress.status) &&
		!hasKnowledgeSources
			? resolvedScrapeProgress
			: null;
	const placeholderScrapeProgress =
		!activeScrapeProgress && !hasKnowledgeSources && pendingScrapeUrl
			? {
					jobId: sessionProgressJobId ?? "session-pending",
					mode: "scrape" as const,
					url: pendingScrapeUrl,
					currentUrl: pendingScrapeUrl,
					status: "pending" as const,
					percent: 1,
					stage: "queued",
					stageLabel: "Training queued",
					pageProgress: {
						totalPages: 0,
						scrapedPages: 0,
						storedPages: 0,
					},
					milestones: [],
					startedAt: new Date().toISOString(),
				}
			: null;

	return (
		<div className="OverflowPanel px-2">
			<div className="mx-auto bg-white dark:bg-[#0A0A0A]  dark:border-[#2A2A2A]  pb-7.5 px-5 rounded-[5px]">
				<div className="mx-auto pt-3">
					<div className="flex flex-col lg:flex-row lg:items-end justify-between gap-4 mb-6">
						<div>
							<h1 className="text-[36px]! font-normal! dark:text-white text-[#202224]">Dashboard Overview</h1>
							<p className="dark:text-white/60 text-base mb-0!">
								Live performance metrics, conversations, and activity trends
							</p>
						</div>
						{widget ? (
							<div
								className={`min-w-[320px] rounded-[10px] border px-4 py-3 ${
									isInstalled
										? "border-[#287130]/40 bg-[linear-gradient(135deg,rgba(61,181,74,0.16),rgba(61,181,74,0.06))]"
										: "border-black/10 bg-[linear-gradient(135deg,rgba(17,24,39,0.04),rgba(17,24,39,0.02))] dark:border-white/10 dark:bg-[linear-gradient(135deg,rgba(255,255,255,0.06),rgba(255,255,255,0.02))]"
								}`}
							>
								<div className="flex items-center justify-between gap-4">
									<div className="min-w-0">
										<p className="text-[18px] leading-tight mb-0! font-semibold text-[#111827] dark:text-white">
											{widget.widgetName}
										</p>
										<p className="mt-1 text-[13px] leading-5 mb-0! text-[#202224]/62 dark:text-white/58">
											{installedDescription}
										</p>
									</div>
									<div
										className={`shrink-0 inline-flex items-center gap-3 rounded-full border px-4 py-2 ${
											isInstalled
												? "border-[#2f9e44]/35 bg-[#3DB54A]/12 text-[#238636] dark:text-[#4ade80]"
												: "border-black/10 bg-black/3 text-[#6b7280] dark:border-white/10 dark:bg-white/5 dark:text-white/70"
										}`}
									>
										<span
											className={`inline-block h-2.5 w-2.5 rounded-full ${
												isInstalled ? "bg-[#22c55e] shadow-[0_0_0_4px_rgba(34,197,94,0.14)]" : "bg-[#9ca3af]"
											}`}
										/>
										<span className="text-[13px] font-semibold tracking-[0.01em]">{installedLabel}</span>
									</div>
								</div>
							</div>
						) : null}
					</div>
				</div>

				{!hasKnowledgeSources && (activeScrapeProgress || placeholderScrapeProgress) ? (
					<div className="mt-6">
						<ScrapeProgressCard
							progress={activeScrapeProgress ?? placeholderScrapeProgress!}
							title="Training data is being prepared"
							url={(activeScrapeProgress ?? placeholderScrapeProgress)?.url}
						/>
					</div>
				) : null}

				<div className="mx-auto grid grid-cols-1 md:grid-cols-2 xl:grid-cols-4 gap-4 mt-10">
					<MetricCard
						title="Knowledge Pages"
						value={knowledgeBase.totalPages}
						description="Total scraped pages available for answers"
						icon={<Database strokeWidth={1} className="h-[30px] p-[2px] w-[30px] text-[#8280FF]" />}
						accentClass="bg-[#8280FF]/11"
						href="/dashboard/data-sources"
					/>
					<MetricCard
						title="Messages"
						value={widgetStats.totalMessages * 2}
						description="Total chat messages sent"
						icon={<MessageCircle strokeWidth={1} className="h-[30px] p-[2px] w-[30px] text-green-600" />}
						accentClass="bg-[#4AD991]/11"
						href="/dashboard/chat-history"
					/>
					<MetricCard
						title="Total Leads"
						value={leadsData?.meta?.total ?? 0}
						description="Total leads captured"
						icon={<Users strokeWidth={1} className="h-[30px] p-[2px] w-[30px] text-[#3F90FF]" />}
						accentClass="bg-[#3F90FF]/11"
						href="/dashboard/leads"
					/>
					<MetricCard
						title="Total Sessions"
						value={conversations.totalSessions}
						description={`${widgetStats.messagesPerView} avg messages per view`}
						icon={<Blocks strokeWidth={1} className="h-[30px] p-[2px] w-[30px] text-amber-600" />}
						accentClass="bg-[#FEC53D]/11"
						href="/dashboard/chat-history"
					/>
				</div>

				{widget && embedScriptSnippet ? (
					<div className="mx-auto  grid grid-cols-1 gap-4 mt-5">
						{embedScriptSnippet ? (
							<div className="rounded-[5px] bg-[#F3F4F8] dark:bg-[#121212] p-6">
								<div className="flex items-center justify-between gap-2">
									<p className="text-base font-medium dark:text-white !mb-0">Embed Script</p>
								</div>
								<div className="flex items-center gap-2 mt-3">
									<div className="flex-1">
										<Input
											readOnly
											value={embedScriptSnippet}
											variant="auth"
											className="text-sm dark:text-green-600/80 p-3 rounded-[5px] border border-[#484848] overflow-x-auto whitespace-pre-wrap break-all"
										/>
									</div>
									<div
										onClick={() => copyToClipboard(embedScriptSnippet, "Embed Script")}
										className="inline-flex text-sm items-center bg-black text-white px-6 !py-5 rounded-[5px] gap-2 cursor-pointer"
									>
										<Copy className="h-4 w-4" />
										Copy Code
									</div>
								</div>
							</div>
						) : null}
					</div>
				) : null}

				<div className="mt-10">
					<div className="flex xl:flex-row flex-col gap-4">
						<div className="xl:w-[70%] w-full">
							<div className="mx-auto grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-4">
								<MetricCard
									title="Avg Session Duration"
									value={`${sessionInsights.avgSessionDurationMinutes} min`}
									description="Average session lifetime"
									icon={<Clock3 strokeWidth={1} className="h-[30px] p-[2px] w-[30px] text-indigo-600" />}
									accentClass="bg-[#8280FF]/11"
								/>
								<MetricCard
									title="Bounce Chats"
									value={`${sessionInsights.bounceRate}%`}
									description={`${sessionInsights.bounceSessions} bounce sessions`}
									icon={<Zap strokeWidth={1} className="h-[30px] p-[2px] w-[30px] text-rose-600" />}
									accentClass="bg-rose-600/11"
								/>
								<MetricCard
									title="Active Days (7d)"
									value={sessionInsights.activeDaysLast7}
									description="Days with activity in last 7 days"
									icon={<BarChart3 strokeWidth={1} className="h-[30px] p-[2px] w-[30px] text-green-600" />}
									accentClass="bg-green-600/11"
								/>
								<MetricCard
									title="Total Ratings"
									value={ratings.totalRatings}
									description="Visitor feedback received"
									icon={<Star strokeWidth={1} className="h-[30px] p-[2px] w-[30px] text-yellow-600" />}
									accentClass="bg-yellow-600/11"
								/>
								<MetricCard
									title="Thumbs Up"
									value={ratings.thumbsUp}
									description="Positive chat ratings"
									icon={<ThumbsUp strokeWidth={1} className="h-[30px] p-[2px] w-[30px] text-green-600" />}
									accentClass="bg-green-600/11"
								/>
								<MetricCard
									title="Satisfaction"
									value={`${ratings.positiveRate}%`}
									description={`${ratings.thumbsDown} thumbs down`}
									icon={<ThumbsDown strokeWidth={1} className="h-[30px] p-[2px] w-[30px] text-rose-600" />}
									accentClass="bg-rose-600/11"
								/>
							</div>
							{/* {conversations.capabilities.chatRating ? (
							<div className="mx-auto grid grid-cols-1 md:grid-cols-3 gap-4 mt-5"></div>
							) : null} */}
						</div>
						<div className="xl:w-[30%] w-full">
							<div className="rounded-[5px] bg-[#F3F4F8] dark:bg-[#121212] p-5">
								<div className="flex items-center justify-between gap-2">
									<h3 className="text-[20px] font-bold dark:text-white">Conversation Health</h3>
									<TvMinimalPlay strokeWidth={1} className="h-6 w-6 text-[#69D1FF]" />
								</div>
								<div className="mt-6 space-y-3 text-sm">
									<div className="flex items-center justify-between">
										<span className="dark:text-white/60">Plan</span>
										<span className="font-bold capitalize">{conversations.planType}</span>
									</div>
									<div className="flex items-center justify-between">
										<span className="dark:text-white/60">Sessions</span>
										<span className="font-bold">{conversations.totalSessions}</span>
									</div>
									<div className="flex items-center justify-between">
										<span className="dark:text-white/60">Avg msgs/session</span>
										<span className="font-bold">{conversations.avgMessagesPerSession}</span>
									</div>
									<div className="flex items-center justify-between">
										<span className="dark:text-white/60">Remaining</span>
										<span className="font-bold">{remainingLabel}</span>
									</div>
								</div>
								<div className="mt-10 h-1.5 w-full rounded-full bg-VariantBlack/20 dark:bg-white/30 overflow-hidden">
									<div
										className={`h-full ${usageProgressColorClass}`}
										style={{
											width: `${usageProgressPercent}%`,
										}}
									/>
								</div>
								<div className="text-sm dark:text-white/60 mt-11">
									{knowledgeBase.totalWebsites} websites, {knowledgeBase.totalPages} pages,{" "}
									{knowledgeBase.totalDocuments} docs, {knowledgeBase.totalChunks} chunks.
								</div>
							</div>
						</div>
					</div>

					<div className="mx-auto w-full gap-4 mt-5">
						<div className="rounded-[5px] bg-[#F3F4F8] dark:bg-[#121212] p-5 xl:col-span-2">
							<div className="flex items-center gap-2">
								<ChartScatter strokeWidth={1} className="h-6 w-6 dark:text-[#CCA1FF]" />
								<h3 className="text-[18px] dark:text-[#CCA1FF]">Last 7 Days Activity</h3>
							</div>
							<AreaActivityChart data={activityLast7Days} />
						</div>
					</div>
				</div>
			</div>
		</div>
	);
}
