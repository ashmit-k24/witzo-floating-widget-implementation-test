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
		<div className="OverflowPanel">
			<div className="px-10  space-y-6 pt-6 pb-10 bg-gradient-to-r from-[#F4F4FF] to-[#FFF1F9]">
				<div className="max-w-7xl mx-auto">
					<div className="flex items-center justify-between">
						<div>
							<h1>
								<ShinyText text="Dashboard Overview" className="text-4xl" color="#111111" shineColor="#878787ff" />
							</h1>
							<p className="text-gray-600 mt-1">Monitor your chatbot performance and manage your widget</p>
						</div>

						{widget && (
							<div className="flex items-start justify-between">
								<div>
									<h2 className="text-xl font-bold text-gray-900 flex items-center">
										{widget.widgetName}{" "}
										<span
											className={`px-3 ml-4 py-1 text-xs font-bold rounded-full ${
												widget.isActive
													? "border border-green-600 text-green-600 font-extrabold"
													: "bg-gray-100 text-gray-600"
											}`}
										>
											{widget.isActive ? "Active" : "Inactive"}
										</span>
									</h2>
									<p className="text-sm text-gray-600 mt-1">
										<span className="font-semibold">Widget Key:</span> {widget.widgetKey}
									</p>
								</div>
							</div>
						)}
					</div>
				</div>

				{/* Widget Status Card */}

				{/* Analytics Cards */}
				<div className="max-w-7xl mx-auto">
					<div className="grid grid-cols-1 md:grid-cols-3 gap-6">
						<div className="bg-white rounded-xl shadow-xs hover:shadow-lg p-6">
							<div className="flex items-center justify-between gap-4">
								<div>
									<p className="text-2xl font-bold text-gray-900">
										{isLoadingAnalytics ? "..." : analytics?.totalViews || 0}
									</p>
									<p className="text-sm text-gray-600">Total Views</p>
								</div>
								<div className="p-3 bg-blue-50 rounded-lg">
									<Eye className="h-10 w-10 text-blue-600" strokeWidth={1.2} />
								</div>
							</div>
						</div>

						<div className="bg-white rounded-xl shadow-xs hover:shadow-lg transition-all duration-300 p-6">
							<div className="flex items-center justify-between gap-4">
								<div>
									<p className="text-2xl font-bold text-gray-900">
										{isLoadingAnalytics ? "..." : analytics?.totalMessages || 0}
									</p>
									<p className="text-sm text-gray-600">Total Messages</p>
								</div>
								<div className="p-3 bg-green-50 rounded-lg">
									<MessageCircle className="h-10 w-10 text-green-600" strokeWidth={1.2} />
								</div>
							</div>
						</div>

						<div className="bg-white rounded-xl shadow-xs hover:shadow-lg transition-all duration-300 p-6">
							<div className="flex items-center justify-between gap-4">
								<div>
									<p className="text-2xl font-bold text-gray-900">
										{isLoadingAnalytics ? "..." : analytics?.uniqueVisitors || 0}
									</p>
									<p className="text-sm text-gray-600">Unique Visitors</p>
								</div>

								<div className="p-3 bg-purple-50 rounded-lg">
									<Activity className="h-10 w-10 text-purple-600" strokeWidth={1.2} />
								</div>
							</div>
						</div>
					</div>
				</div>
			</div>
			{/* Management & Actions Section */}
			<div className="pb-20 max-w-7xl mx-auto	">
				<div className="bg-white rounded-2xl overflow-hidden">
					<div className="p-6 border-b border-gray-50 bg-gray-50/30">
						<h3 className="text-sm font-bold text-gray-600 uppercase tracking-wider ml-1">Management & Setup</h3>
					</div>

					<div className="divide-y divide-gray-50">
						{/* Data Sources Action */}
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
										{totalSources} source{totalSources !== 1 ? "s" : ""} connected
									</p>
								</div>
							</div>
							<div className="flex items-center gap-2 text-sm font-semibold text-blue-600 opacity-0 group-hover:opacity-100 transition-all translate-x-2 group-hover:translate-x-0">
								Manage Sources
								<Activity className="h-4 w-4" />
							</div>
						</Link>

						{/* Customize Action */}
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
									<p className="text-sm text-gray-500 mt-0.5">Customize your widget colors, icons, and branding</p>
								</div>
							</div>
							<div className="flex items-center gap-2 text-sm font-semibold text-purple-600 opacity-0 group-hover:opacity-100 transition-all translate-x-2 group-hover:translate-x-0">
								Customize Now
								<Palette className="h-4 w-4" strokeWidth={1.7} />
							</div>
						</Link>

						{/* Embed Action */}
						<Link
							href="/dashboard/embed"
							className="flex items-center justify-between p-6 hover:bg-gray-50 transition-all group"
						>
							<div className="flex items-center gap-6">
								<div className="p-3 bg-green-50/50 rounded-xl group-hover:bg-green-50 transition-colors">
									<Code className="h-6 w-6 text-green-600" strokeWidth={1.7} />
								</div>
								<div>
									<h4 className="text-lg font-bold text-gray-900">Installation Code</h4>
									<p className="text-sm text-gray-500 mt-0.5">Get the script tag to install Witzo on your website</p>
								</div>
							</div>
							<div className="flex items-center gap-2 text-sm font-semibold text-green-600 opacity-0 group-hover:opacity-100 transition-all translate-x-2 group-hover:translate-x-0">
								Get Code
								<Code className="h-4 w-4" />
							</div>
						</Link>
					</div>
				</div>
			</div>
		</div>
	);
}
