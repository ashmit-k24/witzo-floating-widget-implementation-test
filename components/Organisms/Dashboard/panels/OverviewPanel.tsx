"use client";

import ShinyText from "@/components/ShinyText";
import { useOverviewAnalytics } from "@/providers/overview";
import { useWidget } from "@/providers/widget";
import {
	BarChart3,
	Clock3,
	Copy,
	Database,
	Loader2,
	MessageCircle,
	MessageSquareHeart,
	ThumbsDown,
	ThumbsUp,
	Users,
	Zap,
} from "lucide-react";
import { ReactNode } from "react";
import { toast } from "sonner";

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
}: {
	title: string;
	value: string | number;
	description?: string;
	icon: ReactNode;
	accentClass: string;
}) {
	return (
		<div className="rounded-2xl border border-gray-200 bg-white p-4 shadow-sm hover:shadow-md transition-shadow">
			<div className="flex items-start justify-between gap-3">
				<div>
					<p className="text-[13px] uppercase text-base font-medium text-[#202224]/70">{title}</p>
					<p className="text-[32px] font-bold text-[#202224]">{value}</p>
					{description ? <p className="text-[13px] !mb-0 text-base text-[#202224]/70">{description}</p> : null}
				</div>
				<div className={`rounded-xl p-3 ${accentClass}`}>{icon}</div>
			</div>
		</div>
	);
}

export default function OverviewPanel() {
	const { data: widget } = useWidget();
	const { data: analytics, isLoading, isError } = useOverviewAnalytics();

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
			<div className="px-10 space-y-6 pt-6 pb-10 bg-gradient-to-r from-[#F4F4FF] to-[#FFF1F9]">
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
	const isEnterprisePlan = conversations.planType === "enterprise";
	const remainingLabel = isEnterprisePlan ? "Unlimited" : (conversations.conversationsRemaining ?? "Custom");
	const usageProgressPercent = isEnterprisePlan
		? 100
		: Math.min(100, (conversations.conversationsUsed / Math.max(1, conversations.conversationsLimit || 1)) * 100);
	const usageProgressColorClass = isEnterprisePlan
		? "bg-green-500"
		: conversations.isAtLimit
			? "bg-red-500"
			: conversations.isApproachingLimit
				? "bg-amber-500"
				: "bg-green-500";

	return (
		<div className="OverflowPanel">
			<div className="mx-auto bg-gradient-to-r from-[#F4F4FF] to-[#FFF1F9] px-5 pb-7 rounded-2xl">
				<div className="mx-auto">
					<div className="flex items-end justify-between gap-4 mb-6">
						<div>
							<h1>
								<ShinyText
									text="Dashboard Overview"
									className="text-4xl font-semibold"
									color="#111111"
									shineColor="#878787ff"
								/>
							</h1>
							<p className="text-gray-700 text-base !mb-0">
								Live performance metrics, conversations, and activity trends
							</p>
						</div>

						{widget ? (
							<div className="rounded-md border border-gray-200 bg-white/50 backdrop-blur-sm px-3 py-2">
								<div className="flex items-center justify-between gap-3">
									<p className="text-sm !mb-0 font-bold text-gray-900 truncate">{widget.widgetName}</p>
									<div className="flex items-center gap-1.5">
										<span
											className={`inline-block h-3 w-3 rounded-full ${
												widget.isActive ? "bg-green-500 shadow-[0_0_6px_1px_rgba(34,197,94,0.5)]" : "bg-gray-400"
											}`}
										/>
										<span className={`text-xs font-semibold ${widget.isActive ? "text-green-600" : "text-gray-500"}`}>
											{widget.isActive ? "Active" : "Inactive"}
										</span>
									</div>
								</div>
							</div>
						) : null}
					</div>
				</div>

				<div className="mx-auto grid grid-cols-1 md:grid-cols-2 xl:grid-cols-4 gap-4">
					<MetricCard
						title="Knowledge Pages"
						value={knowledgeBase.totalPages}
						description="Total scraped pages available for answers"
						icon={<Database className="h-[40px] p-1 w-[40px] text-[#8280FF]" strokeWidth={1.5} />}
						accentClass="bg-[#8280FF]/21"
					/>
					<MetricCard
						title="Messages"
						value={widgetStats.totalMessages}
						description="Total chat messages sent"
						icon={<MessageCircle className="h-[40px] p-1 w-[40px] text-green-600" strokeWidth={1.5} />}
						accentClass="bg-[#4AD991]/21"
					/>
					<MetricCard
						title="Unique Visitors"
						value={widgetStats.uniqueVisitors}
						description="Distinct visitor IPs"
						icon={<Users className="h-[40px] p-1 w-[40px] text-[#3F90FF]" strokeWidth={1.5} />}
						accentClass="bg-[#3F90FF]/21"
					/>
					<MetricCard
						title="Total Sessions"
						value={conversations.totalSessions}
						description={`${widgetStats.messagesPerView} avg messages per view`}
						icon={<MessageSquareHeart className="h-[40px] p-1 w-[40px] text-amber-600" strokeWidth={1.5} />}
						accentClass="bg-[#FEC53D]/21"
					/>
				</div>

				{widget && embedScriptSnippet ? (
					<div className="mx-auto  grid grid-cols-1 gap-4 mt-5">
						{embedScriptSnippet ? (
							<div className="rounded-2xl border border-gray-200 bg-white backdrop-blur-sm p-6">
								<div className="flex items-center justify-between gap-2">
									<p className="text-base font-medium text-[#202224] !mb-0">Embed Script</p>
									<button
										type="button"
										onClick={() => copyToClipboard(embedScriptSnippet, "Embed Script")}
										className="inline-flex items-center bg-black text-white py-2 px-3 rounded-[5px] gap-2 cursor-pointer text-xs"
									>
										<Copy className="h-4 w-4" />
										Copy
									</button>
								</div>
								<pre className="text-xs text-blue-700 mt-2 !mb-0 p-3 rounded-lg bg-gray-50 border border-gray-200 overflow-x-auto whitespace-pre-wrap break-all">
									{embedScriptSnippet}
								</pre>
							</div>
						) : null}
					</div>
				) : null}
			</div>

			<div className="mt-10">
				<div className="mx-auto grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-4">
					<MetricCard
						title="Avg Session Duration"
						value={`${sessionInsights.avgSessionDurationMinutes} min`}
						description="Average session lifetime"
						icon={<Clock3 className="h-[40px] p-1 w-[40px] text-indigo-600" strokeWidth={1.5} />}
						accentClass="bg-indigo-50"
					/>
					<MetricCard
						title="Bounce Rate"
						value={`${sessionInsights.bounceRate}%`}
						description={`${sessionInsights.bounceSessions} bounce sessions`}
						icon={<Zap className="h-[40px] p-1 w-[40px] text-rose-600" strokeWidth={1.5} />}
						accentClass="bg-rose-50"
					/>
					<MetricCard
						title="Active Days (7d)"
						value={sessionInsights.activeDaysLast7}
						description="Days with activity in last 7 days"
						icon={<BarChart3 className="h-[40px] p-1 w-[40px] text-cyan-600" strokeWidth={1.5} />}
						accentClass="bg-cyan-50"
					/>
				</div>
				{conversations.capabilities.chatRating ? (
					<div className="mx-auto grid grid-cols-1 md:grid-cols-3 gap-4 mt-5">
						<MetricCard
							title="Total Ratings"
							value={ratings.totalRatings}
							description="Visitor feedback received"
							icon={<MessageSquareHeart className="h-[40px] p-1 w-[40px] text-purple-600" />}
							accentClass="bg-purple-50"
						/>
						<MetricCard
							title="Thumbs Up"
							value={ratings.thumbsUp}
							description="Positive chat ratings"
							icon={<ThumbsUp className="h-[40px] p-1 w-[40px] text-green-600" />}
							accentClass="bg-green-50"
						/>
						<MetricCard
							title="Satisfaction"
							value={`${ratings.positiveRate}%`}
							description={`${ratings.thumbsDown} thumbs down`}
							icon={<ThumbsDown className="h-[40px] p-1 w-[40px] text-rose-600" />}
							accentClass="bg-rose-50"
						/>
					</div>
				) : null}

				<div className="mx-auto grid grid-cols-1 xl:grid-cols-3 gap-4 mt-5">
					<div className="rounded-2xl border border-gray-200 bg-white p-5 shadow-sm xl:col-span-2">
						<div className="flex items-center gap-2">
							<BarChart3 className="h-6 w-6 text-indigo-600" />
							<h3 className="text-[20px] font-bold text-[#202224]">Last 7 Days Activity</h3>
						</div>
						<div className="mt-4 grid grid-cols-7 gap-2">
							{activityLast7Days.map((point) => {
								const height = Math.max(12, Math.min(72, point.totalEvents * 10));
								return (
									<div key={point.date} className="flex flex-col items-center gap-2">
										<div className="w-full h-20 rounded-md bg-gray-50 flex items-end p-1">
											<div className="w-full rounded-sm bg-[#8280FF]" style={{ height }} />
										</div>
										<p className="text-[12px] text-[#202224]">{formatDate(point.date)}</p>
										<p className="text-xs font-bold text-[#202224]">{point.totalEvents}</p>
									</div>
								);
							})}
						</div>
					</div>
					<div className="rounded-2xl border border-gray-200 bg-white p-5 shadow-sm">
						<div className="flex items-center gap-2">
							<MessageSquareHeart className="h-6 w-6 text-blue-600" strokeWidth={1.25} />
							<h3 className="text-[20px] font-bold text-[#202224]">Conversation Health</h3>
						</div>
						<div className="mt-4 space-y-3 text-sm">
							<div className="flex items-center justify-between">
								<span className="text-[#202224]">Plan</span>
								<span className="font-bold capitalize">{conversations.planType}</span>
							</div>
							<div className="flex items-center justify-between">
								<span className="text-[#202224]">Sessions</span>
								<span className="font-bold">{conversations.totalSessions}</span>
							</div>
							<div className="flex items-center justify-between">
								<span className="text-[#202224]">Avg msgs/session</span>
								<span className="font-bold">{conversations.avgMessagesPerSession}</span>
							</div>
							<div className="flex items-center justify-between">
								<span className="text-[#202224]">Remaining</span>
								<span className="font-bold">{remainingLabel}</span>
							</div>
						</div>
						<div className="mt-4 h-2 w-full rounded-full bg-gray-100 overflow-hidden">
							<div
								className={`h-full ${usageProgressColorClass}`}
								style={{
									width: `${usageProgressPercent}%`,
								}}
							/>
						</div>
						<div className="mt-4 rounded-lg border border-gray-100 bg-gray-50 p-3 text-sm text-[#202224]">
							{knowledgeBase.totalWebsites} websites, {knowledgeBase.totalPages} pages, {knowledgeBase.totalDocuments}{" "}
							docs, {knowledgeBase.totalChunks} chunks.
						</div>
					</div>
				</div>
			</div>
		</div>
	);
}
