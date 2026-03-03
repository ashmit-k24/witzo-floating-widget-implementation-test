"use client";

import ShinyText from "@/components/ShinyText";
import { useWidget, useWidgetAnalytics } from "@/providers/widget";
import { useFetchSources } from "@/providers/webScraper";
import { Activity, Code, Database, Eye, MessageCircle, Palette } from "lucide-react";
import Link from "next/link";

export default function OverviewPanel() {
	const { data: widget } = useWidget();
	const { data: analytics, isLoading: isLoadingAnalytics } = useWidgetAnalytics();
	const { data: sourcesData } = useFetchSources();
	const totalSources = (sourcesData?.websites?.length ?? 0) + (sourcesData?.documents?.length ?? 0);

	return (
		<div className="px-10 max-w-7xl mx-auto space-y-6 mt-6 mb-10">
			<div>
				<h1>
					<ShinyText text="Dashboard Overview" className="text-4xl" color="#111111" shineColor="#878787ff" />
				</h1>
				<p className="text-gray-600 mt-1">Monitor your chatbot performance and manage your widget</p>
			</div>

			{/* Widget Status Card */}
			{widget && (
				<div className=" bg-white backdrop-blur-xl rounded-2xl shadow-[0_6px_20px_0_rgba(31,38,120,0.08)] border border-gray-200 p-6 transition-all duration-300 hover:shadow-md group">
					<div className="flex items-start justify-between">
						<div>
							<h2 className="text-xl font-bold text-gray-900 flex items-center">{widget.widgetName}</h2>
							<p className="text-sm text-gray-600 mt-1">
								<span className="font-semibold">Widget Key:</span> {widget.widgetKey}
							</p>
						</div>
						<span
							className={`px-3 py-1 text-xs font-bold rounded-full ${
								widget.isActive ? "bg-green-100 text-green-700" : "bg-gray-100 text-gray-600"
							}`}
						>
							{widget.isActive ? "Active" : "Inactive"}
						</span>
					</div>
				</div>
			)}

			{/* Analytics Cards */}
			<div className="grid grid-cols-1 md:grid-cols-3 gap-6">
				<div className="bg-white rounded-xl shadow-[0_6px_20px_0_rgba(31,38,120,0.08)] hover:shadow-md p-6 border border-gray-200">
					<div className="flex items-center gap-4">
						<div className="p-3 bg-blue-50 rounded-lg">
							<Eye className="h-6 w-6 text-blue-600" />
						</div>
						<div>
							<p className="text-2xl font-bold text-gray-900">
								{isLoadingAnalytics ? "..." : analytics?.totalViews || 0}
							</p>
							<p className="text-sm text-gray-600">Total Views</p>
						</div>
					</div>
				</div>

				<div className="bg-white rounded-xl shadow-[0_6px_20px_0_rgba(31,38,120,0.08)] hover:shadow-md transition-all duration-300 p-6 border border-gray-200">
					<div className="flex items-center gap-4">
						<div className="p-3 bg-green-50 rounded-lg">
							<MessageCircle className="h-6 w-6 text-green-600" />
						</div>
						<div>
							<p className="text-2xl font-bold text-gray-900">
								{isLoadingAnalytics ? "..." : analytics?.totalMessages || 0}
							</p>
							<p className="text-sm text-gray-600">Total Messages</p>
						</div>
					</div>
				</div>

				<div className="bg-white rounded-xl shadow-[0_6px_20px_0_rgba(31,38,120,0.08)] hover:shadow-md transition-all duration-300 p-6 border border-gray-200">
					<div className="flex items-center gap-4">
						<div className="p-3 bg-purple-50 rounded-lg">
							<Activity className="h-6 w-6 text-purple-600" />
						</div>
						<div>
							<p className="text-2xl font-bold text-gray-900">
								{isLoadingAnalytics ? "..." : analytics?.uniqueVisitors || 0}
							</p>
							<p className="text-sm text-gray-600">Unique Visitors</p>
						</div>
					</div>
				</div>
			</div>

			{/* Data Sources Summary */}
			<div className="bg-white rounded-xl shadow-[0_6px_20px_0_rgba(31,38,120,0.08)] hover:shadow-md transition-all duration-300 p-6 border border-gray-200">
				<div className="flex items-center justify-between">
					<div>
						<h3 className="text-lg font-bold text-gray-900">Data Sources</h3>
						<p className="text-sm text-gray-600 mt-1">
							{totalSources} source{totalSources !== 1 ? "s" : ""} connected
						</p>
					</div>
					<Link href="/dashboard/data-sources" className="text-sm text-blue-600 hover:text-blue-700 font-medium">
						Manage Sources
					</Link>
				</div>
			</div>

			{/* Quick Actions */}
			<div>
				<h3 className="text-lg font-bold text-gray-900 mb-4">Quick Actions</h3>
				<div className="grid grid-cols-1 md:grid-cols-3 gap-4">
					<Link
						href="/dashboard/data-sources"
						className="flex items-center gap-4 bg-white rounded-xl shadow-sm p-5 border border-gray-200 hover:border-blue-300 hover:shadow-md transition-all"
					>
						<div className="p-3 bg-blue-50 rounded-lg">
							<Database className="h-5 w-5 text-blue-600" />
						</div>
						<div>
							<p className="font-medium text-gray-900">Data Sources</p>
							<p className="text-xs text-gray-500">Add or manage data</p>
						</div>
					</Link>

					<Link
						href="/dashboard/customize"
						className="flex items-center gap-4 bg-white rounded-xl shadow-sm p-5 border border-gray-200 hover:border-purple-300 hover:shadow-md transition-all"
					>
						<div className="p-3 bg-purple-50 rounded-lg">
							<Palette className="h-5 w-5 text-purple-600" />
						</div>
						<div>
							<p className="font-medium text-gray-900">Customize Widget</p>
							<p className="text-xs text-gray-500">Colors, text, style</p>
						</div>
					</Link>

					<Link
						href="/dashboard/embed"
						className="flex items-center gap-4 bg-white rounded-xl shadow-sm p-5 border border-gray-200 hover:border-green-300 hover:shadow-md transition-all"
					>
						<div className="p-3 bg-green-50 rounded-lg">
							<Code className="h-5 w-5 text-green-600" />
						</div>
						<div>
							<p className="font-medium text-gray-900">Embed Code</p>
							<p className="text-xs text-gray-500">Install on your site</p>
						</div>
					</Link>
				</div>
			</div>
		</div>
	);
}
