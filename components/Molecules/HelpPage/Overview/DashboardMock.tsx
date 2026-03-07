"use client";

import { motion } from "framer-motion";
import { Wand2, Database, Globe, RefreshCw } from "lucide-react";
import BrowserFrame from "./BrowserFrame";

const DashboardMock = () => (
	<BrowserFrame title="WITZO Dashboard - Create Agent">
		<div className="flex flex-col gap-6 h-full">
			<div className="flex justify-between items-center">
				<div className="space-y-1">
					<div className="h-4 w-32 bg-gray-100 rounded-md" />
					<div className="h-3 w-48 bg-gray-50 rounded-md" />
				</div>
				<div className="flex gap-2">
					<div className="w-8 h-8 rounded-full bg-violet-100 flex items-center justify-center">
						<RefreshCw className="w-4 h-4 text-violet-600" />
					</div>
					<div className="h-8 w-24 rounded-lg bg-gray-100" />
				</div>
			</div>

			<div className="grid grid-cols-2 gap-4">
				<div className="p-5 rounded-2xl border border-violet-100 bg-violet-50/40 relative overflow-hidden">
					<div className="mb-2 flex items-center justify-between">
						<span className="text-[10px] uppercase font-bold text-violet-500 tracking-wider">Agent Status</span>
						<div className="w-2 h-2 rounded-full bg-green-500 animate-pulse shadow-[0_0_8px_rgba(34,197,94,0.6)]" />
					</div>
					<div className="text-xl font-bold text-gray-800 ">Active Training</div>
					<div className="mt-4 flex flex-col gap-2">
						<div className="h-1.5 w-full bg-violet-100 rounded-full overflow-hidden">
							<motion.div
								initial={{ width: 0 }}
								whileInView={{ width: "65%" }}
								transition={{ duration: 2, ease: "easeInOut", delay: 0.5 }}
								className="h-full bg-violet-600"
							/>
						</div>
						<div className="flex justify-between text-[10px] font-bold text-violet-400">
							<span>Training Progress</span>
							<span>65%</span>
						</div>
					</div>
				</div>
				<div className="p-5 rounded-2xl border border-emerald-100 bg-emerald-50/40">
					<div className="mb-2 flex items-center justify-between">
						<span className="text-[10px] uppercase font-bold text-emerald-500 tracking-wider">Pages Picked</span>
						<Database className="w-3 h-3 text-emerald-400" />
					</div>
					<div className="text-xl font-bold text-gray-800 ">42 URLs</div>
					<div className="mt-3 text-[11px] text-emerald-600 font-medium">Scraping completed successfully</div>
				</div>
			</div>

			<div className="flex-1 flex flex-col justify-center items-center py-6">
				<div className="w-full max-w-xs space-y-4 mb-4">
					<div className="h-10 w-full bg-white border border-gray-200 rounded-xl px-4 flex items-center gap-3">
						<Globe className="w-4 h-4 text-gray-400" />
						<span className="text-xs text-gray-400">https://yourwebsite.com</span>
					</div>
				</div>
				<motion.button
					whileHover={{ scale: 1.02 }}
					className="group px-8 py-4 bg-violet-600 text-white rounded-2xl font-bold text-sm shadow-xl shadow-violet-200 flex items-center gap-3 transition-all hover:bg-violet-700"
				>
					<Wand2 className="w-5 h-5 group-hover:rotate-12 transition-transform" />
					Create Agent
				</motion.button>
				<p className="mt-4 text-xs text-gray-400 font-medium italic">Enter your website URL to begin</p>
			</div>
		</div>
	</BrowserFrame>
);

export default DashboardMock;
