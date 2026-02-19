"use client";

import ShinyText from "@/components/ShinyText";
import { useOverviewAnalytics } from "@/providers/overview";
import { useWidget } from "@/providers/widget";
import {
	Activity,
	BarChart3,
	Code,
	Database,
	Eye,
	Loader2,
	MessageCircle,
	MessagesSquare,
	Palette,
	Users,
} from "lucide-react";
import Link from "next/link";
import { ReactNode } from "react";

function formatDate(dateString: string) {
	const date = new Date(dateString);
	if (Number.isNaN(date.getTime())) {
		return "-";
	}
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
		<div className="rounded-2xl border border-gray-200 bg-white p-5 shadow-sm">
			<div className="flex items-start justify-between gap-3">
				<div>
					<p className="text-xs font-semibold uppercase tracking-wider text-gray-500">{title}</p>
					<p className="mt-2 text-3xl font-bold text-gray-900">{value}</p>
					{description ? <p className="mt-1 text-xs text-gray-500">{description}</p> : null}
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

	const { widget: widgetStats, conversations, knowledgeBase, activityLast7Days } = analytics;

	return (
		<div className="OverflowPanel">
			<div className="px-10 space-y-6 pt-6 pb-10 bg-gradient-to-r from-[#F4F4FF] to-[#FFF1F9]">
				<div className="max-w-7xl mx-auto">
					<div className="flex items-start justify-between gap-4">
						<div>
							<h1>
								<ShinyText text="Dashboard Overview" className="text-4xl" color="#111111" shineColor="#878787ff" />
							</h1>
							<p className="text-gray-600 mt-1">Analytics, conversations, and knowledge base health at a glance</p>
						</div>

						{widget ? (
							<div className="rounded-xl border border-gray-200 bg-white px-4 py-3 shadow-sm">
								<p className="text-sm font-semibold text-gray-900">{widget.widgetName}</p>
								<p className="text-xs text-gray-500 mt-1">
									Status:{" "}
									<span className={widget.isActive ? "text-green-600 font-semibold" : "text-gray-600 font-semibold"}>
										{widget.isActive ? "Active" : "Inactive"}
									</span>
								</p>
							</div>
						) : null}
					</div>
				</div>

				<div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-2 xl:grid-cols-4 gap-4">
					<MetricCard
						title="Widget Views"
						value={widgetStats.totalViews}
						description="Total widget load events"
						icon={<Eye className="h-6 w-6 text-blue-600" />}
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

				<div className="max-w-7xl mx-auto grid grid-cols-1 xl:grid-cols-3 gap-4">
					<div className="rounded-2xl border border-gray-200 bg-white p-5 shadow-sm xl:col-span-2">
						<div className="flex items-center gap-2">
							<BarChart3 className="h-5 w-5 text-indigo-600" />
							<h3 className="text-base font-semibold text-gray-900">Last 7 Days Activity</h3>
						</div>
						<div className="mt-4 grid grid-cols-7 gap-2">
							{activityLast7Days.map((point) => {
								const height = Math.max(12, Math.min(72, point.totalEvents * 10));
								return (
									<div key={point.date} className="flex flex-col items-center gap-2">
										<div className="w-full h-20 rounded-md bg-gray-50 flex items-end p-1">
											<div className="w-full rounded-sm bg-indigo-500" style={{ height }} />
										</div>
										<p className="text-[11px] text-gray-500">{formatDate(point.date)}</p>
										<p className="text-xs font-semibold text-gray-700">{point.totalEvents}</p>
									</div>
								);
							})}
						</div>
					</div>

					<div className="rounded-2xl border border-gray-200 bg-white p-5 shadow-sm">
						<div className="flex items-center gap-2">
							<MessagesSquare className="h-5 w-5 text-blue-600" />
							<h3 className="text-base font-semibold text-gray-900">Conversation Health</h3>
						</div>
						<div className="mt-4 space-y-3 text-sm">
							<div className="flex items-center justify-between">
								<span className="text-gray-600">Plan</span>
								<span className="font-semibold capitalize">{conversations.planType}</span>
							</div>
							<div className="flex items-center justify-between">
								<span className="text-gray-600">Sessions</span>
								<span className="font-semibold">{conversations.totalSessions}</span>
							</div>
							<div className="flex items-center justify-between">
								<span className="text-gray-600">Avg msgs/session</span>
								<span className="font-semibold">{conversations.avgMessagesPerSession}</span>
							</div>
							<div className="flex items-center justify-between">
								<span className="text-gray-600">Remaining</span>
								<span className="font-semibold">{conversations.conversationsRemaining}</span>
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
					</div>
				</div>
			</div>

			<div className="pb-20 max-w-7xl mx-auto">
				<div className="rounded-2xl overflow-hidden border border-gray-200 bg-white">
					<div className="p-6 border-b border-gray-100 bg-gray-50/40 flex items-center justify-between">
						<h3 className="text-sm font-bold text-gray-600 uppercase tracking-wider ml-1">Knowledge Base & Actions</h3>
						<div className="text-xs text-gray-500">
							{knowledgeBase.totalWebsites} websites, {knowledgeBase.totalPages} pages, {knowledgeBase.totalDocuments}{" "}
							docs
						</div>
					</div>

					<div className="divide-y divide-gray-50">
						<Link
							href="/dashboard/data-sources"
							className="flex items-center justify-between p-6 hover:bg-gray-50 transition-all group"
						>
							<div className="flex items-center gap-6">
								<div className="p-3 bg-blue-50/50 rounded-xl group-hover:bg-blue-50 transition-colors">
									<Database className="h-6 w-6 text-blue-600" strokeWidth={1.7} />
								</div>
								<div>
									<h4 className="text-lg font-bold text-gray-900">Data Sources</h4>
									<p className="text-sm text-gray-500 mt-0.5">
										{knowledgeBase.totalWebsites + knowledgeBase.totalDocuments} sources connected
									</p>
								</div>
							</div>
							<div className="text-sm font-semibold text-blue-600">Manage</div>
						</Link>

						<Link
							href="/dashboard/customize"
							className="flex items-center justify-between p-6 hover:bg-gray-50 transition-all group"
						>
							<div className="flex items-center gap-6">
								<div className="p-3 bg-purple-50/50 rounded-xl group-hover:bg-purple-50 transition-colors">
									<Palette className="h-6 w-6 text-purple-600" strokeWidth={1.7} />
								</div>
								<div>
									<h4 className="text-lg font-bold text-gray-900">Appearance & Style</h4>
									<p className="text-sm text-gray-500 mt-0.5">Customize your widget UI and branding</p>
								</div>
							</div>
							<div className="text-sm font-semibold text-purple-600">Customize</div>
						</Link>

						<Link
							href="/dashboard/embed"
							className="flex items-center justify-between p-6 hover:bg-gray-50 transition-all group"
						>
							<div className="flex items-center gap-6">
								<div className="p-3 bg-green-50/50 rounded-xl group-hover:bg-green-50 transition-colors">
									<Code className="h-6 w-6 text-green-600" strokeWidth={1.7} />
								</div>
								<div>
									<h4 className="text-lg font-bold text-gray-900">Embed Code</h4>
									<p className="text-sm text-gray-500 mt-0.5">Get installation code and deploy</p>
								</div>
							</div>
							<div className="text-sm font-semibold text-green-600">Open</div>
						</Link>
					</div>
				</div>
			</div>
		</div>
	);
}
