"use client";

import ShinyText from "@/components/ShinyText";
import { useOverviewAnalytics } from "@/providers/overview";
import { useWidget } from "@/providers/widget";
import {
	Activity,
	BarChart3,
	Clock3,
	Database,
	Loader2,
	MessageCircle,
	MessagesSquare,
	Users,
	Zap,
} from "lucide-react";
import { ReactNode } from "react";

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
		<div className="rounded-2xl border border-gray-200 bg-white p-6 shadow-sm hover:shadow-md transition-shadow">
			<div className="flex items-start justify-between gap-3">
				<div>
					<p className="text-[11px] font-bold uppercase tracking-[0.08em] text-gray-500">{title}</p>
					<p className="mt-2 text-4xl font-bold text-gray-800 leading-none">{value}</p>
					{description ? <p className="mt-2 text-xs text-gray-500 font-medium">{description}</p> : null}
				</div>
				<div className={`rounded-xl p-3 ${accentClass}`}>{icon}</div>
			</div>
		</div>
	);
}

export default function OverviewPanel() {
	const { data: widget } = useWidget();
	const { data: analytics, isLoading, isError } = useOverviewAnalytics();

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

	const { widget: widgetStats, conversations, knowledgeBase, sessionInsights, activityLast7Days } = analytics;

	return (
		<div className="OverflowPanel">
			<div className="px-10 space-y-6 pt-6 pb-10 bg-gradient-to-r from-[#F4F4FF] to-[#FFF1F9]">
				<div className="max-w-7xl mx-auto">
					<div className="flex items-start justify-between gap-4">
						<div>
							<h1>
								<ShinyText
									text="Dashboard Overview"
									className="text-4xl font-semibold"
									color="#111111"
									shineColor="#878787ff"
								/>
							</h1>
							<p className="text-gray-700 mt-2 text-base ">
								Live performance metrics, conversations, and activity trends
							</p>
						</div>

						{widget ? (
							<div className="rounded-2xl border border-gray-200 bg-white/50 backdrop-blur-sm px-5 py-3.5 shadow-sm flex flex-col gap-1.5 min-w-[160px]">
								<p className="text-[10px] font-semibold uppercase tracking-widest text-gray-400">Widget</p>
								<p className="text-sm font-bold text-gray-900 truncate">{widget.widgetName}</p>
								<div className="flex items-center gap-1.5">
									<span
										className={`inline-block h-2 w-2 rounded-full ${
											widget.isActive ? "bg-green-500 shadow-[0_0_6px_1px_rgba(34,197,94,0.5)]" : "bg-gray-400"
										}`}
									/>
									<span className={`text-xs font-semibold ${widget.isActive ? "text-green-600" : "text-gray-500"}`}>
										{widget.isActive ? "Active" : "Inactive"}
									</span>
								</div>
							</div>
						) : null}
					</div>
				</div>

				<div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-2 xl:grid-cols-4 gap-4">
					<MetricCard
						title="Knowledge Pages"
						value={knowledgeBase.totalPages}
						description="Total scraped pages available for answers"
						icon={<Database className="h-6 w-6 text-blue-600" />}
						accentClass="bg-blue-50"
					/>
					<MetricCard
						title="Messages"
						value={widgetStats.totalMessages}
						description="Total chat messages sent"
						icon={<MessageCircle className="h-6 w-6 text-green-600" />}
						accentClass="bg-green-50"
					/>
					<MetricCard
						title="Unique Visitors"
						value={widgetStats.uniqueVisitors}
						description="Distinct visitor IPs"
						icon={<Users className="h-6 w-6 text-purple-600" />}
						accentClass="bg-purple-50"
					/>
					<MetricCard
						title="Engagement Rate"
						value={`${widgetStats.engagementRate}%`}
						description="Messages per view"
						icon={<Activity className="h-6 w-6 text-amber-600" />}
						accentClass="bg-amber-50"
					/>
				</div>

				<div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-4">
					<MetricCard
						title="Avg Session Duration"
						value={`${sessionInsights.avgSessionDurationMinutes} min`}
						description="Average session lifetime"
						icon={<Clock3 className="h-6 w-6 text-indigo-600" />}
						accentClass="bg-indigo-50"
					/>
					<MetricCard
						title="Bounce Rate"
						value={`${sessionInsights.bounceRate}%`}
						description={`${sessionInsights.bounceSessions} bounce sessions`}
						icon={<Zap className="h-6 w-6 text-rose-600" />}
						accentClass="bg-rose-50"
					/>
					<MetricCard
						title="Active Days (7d)"
						value={sessionInsights.activeDaysLast7}
						description="Days with activity in last 7 days"
						icon={<BarChart3 className="h-6 w-6 text-cyan-600" />}
						accentClass="bg-cyan-50"
					/>
				</div>

				<div className="max-w-7xl mx-auto grid grid-cols-1 xl:grid-cols-3 gap-4">
					<div className="rounded-2xl border border-gray-200 bg-white p-5 shadow-sm xl:col-span-2">
						<div className="flex items-center gap-2">
							<BarChart3 className="h-5 w-5 text-indigo-600" />
							<h3 className="text-lg font-bold text-gray-900">Last 7 Days Activity</h3>
						</div>
						<div className="mt-4 grid grid-cols-7 gap-2">
							{activityLast7Days.map((point) => {
								const height = Math.max(12, Math.min(72, point.totalEvents * 10));
								return (
									<div key={point.date} className="flex flex-col items-center gap-2">
										<div className="w-full h-20 rounded-md bg-gray-50 flex items-end p-1">
											<div className="w-full rounded-sm bg-indigo-500" style={{ height }} />
										</div>
										<p className="text-[11px] text-gray-500 font-semibold">{formatDate(point.date)}</p>
										<p className="text-xs font-bold text-gray-700">{point.totalEvents}</p>
									</div>
								);
							})}
						</div>
					</div>

					<div className="rounded-2xl border border-gray-200 bg-white p-5 shadow-sm">
						<div className="flex items-center gap-2">
							<MessagesSquare className="h-5 w-5 text-blue-600" />
							<h3 className="text-lg font-bold text-gray-900">Conversation Health</h3>
						</div>
						<div className="mt-4 space-y-3 text-sm">
							<div className="flex items-center justify-between">
								<span className="text-gray-600 font-medium">Plan</span>
								<span className="font-bold capitalize">{conversations.planType}</span>
							</div>
							<div className="flex items-center justify-between">
								<span className="text-gray-600 font-medium">Sessions</span>
								<span className="font-bold">{conversations.totalSessions}</span>
							</div>
							<div className="flex items-center justify-between">
								<span className="text-gray-600 font-medium">Avg msgs/session</span>
								<span className="font-bold">{conversations.avgMessagesPerSession}</span>
							</div>
							<div className="flex items-center justify-between">
								<span className="text-gray-600 font-medium">Remaining</span>
								<span className="font-bold">{conversations.conversationsRemaining}</span>
							</div>
						</div>
						<div className="mt-4 h-2 w-full rounded-full bg-gray-100 overflow-hidden">
							<div
								className={`h-full ${conversations.isAtLimit ? "bg-red-500" : conversations.isApproachingLimit ? "bg-amber-500" : "bg-green-500"}`}
								style={{
									width: `${Math.min(100, (conversations.conversationsUsed / Math.max(1, conversations.conversationsLimit)) * 100)}%`,
								}}
							/>
						</div>
						<div className="mt-4 rounded-lg border border-gray-100 bg-gray-50 p-3 text-xs text-gray-600">
							{knowledgeBase.totalWebsites} websites, {knowledgeBase.totalPages} pages, {knowledgeBase.totalDocuments}{" "}
							docs, {knowledgeBase.totalChunks} chunks.
						</div>
					</div>
				</div>
			</div>
		</div>
	);
}
