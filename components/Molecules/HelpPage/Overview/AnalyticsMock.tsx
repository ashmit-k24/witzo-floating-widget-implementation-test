"use client";

import { motion } from "framer-motion";
import { TrendingUp } from "lucide-react";
import BrowserFrame from "./BrowserFrame";

const AnalyticsMock = () => (
	<BrowserFrame title="Analytics Dashboard">
		<div className="flex flex-col gap-6 flex-1">
			<div className="grid grid-cols-4 gap-3">
				{[
					{ label: "Total Chats", val: "1,248", change: "+12%" },
					{ label: "Avg Response", val: "0.2s", change: "Stable" },
					{ label: "Escalated", val: "14", change: "-5%" },
					{ label: "Knowledge Gaps", val: "3", change: "Attention" },
				].map((stat, i) => (
					<div key={i} className="p-3 rounded-xl border border-gray-100 bg-white shadow-sm flex flex-col gap-1">
						<span className="text-[9px] uppercase font-bold text-gray-400 tracking-wider ">{stat.label}</span>
						<div className="text-sm font-black text-gray-800 ">{stat.val}</div>
						<div
							className={`text-[8px] font-bold ${stat.change.includes("+") ? "text-emerald-500" : stat.change.includes("-") ? "text-blue-500" : "text-amber-500"}`}
						>
							{stat.change}
						</div>
					</div>
				))}
			</div>

			<div className="flex-1 grid grid-cols-12 gap-4">
				<div className="col-span-8 p-4 rounded-xl border border-gray-100 bg-gray-50/30 flex flex-col gap-3">
					<div className="flex items-center justify-between">
						<span className="text-[11px] font-bold text-gray-700">Engagement Volume</span>
						<TrendingUp className="w-3 h-3 text-violet-400" />
					</div>
					<div className="flex-1 flex items-end gap-1.5 pb-2">
						{[30, 45, 35, 60, 55, 80, 65, 90, 75, 85, 95, 100].map((h, i) => (
							<motion.div
								key={i}
								initial={{ height: 0 }}
								whileInView={{ height: `${h}%` }}
								transition={{ duration: 1, delay: i * 0.05 }}
								className="flex-1 bg-violet-200 rounded-t-sm relative group"
							>
								<div className="absolute inset-0 bg-violet-600 opacity-0 group-hover:opacity-100 transition-opacity rounded-t-sm" />
							</motion.div>
						))}
					</div>
				</div>
				<div className="col-span-4 flex flex-col gap-3">
					<div className="p-4 rounded-xl border border-gray-100 bg-white shadow-sm flex-1 flex flex-col gap-2">
						<span className="text-[11px] font-bold text-gray-700">Top Questions</span>
						<div className="space-y-2">
							{["Pricing plans?", "API key?", "Setup guide"].map((q, i) => (
								<div key={i} className="flex flex-col gap-1">
									<div className="flex justify-between text-[10px] items-center">
										<span className="font-bold text-gray-500 truncate w-2/3">{q}</span>
										<span className="text-gray-300">82%</span>
									</div>
									<div className="h-1 w-full bg-gray-50 rounded-full overflow-hidden">
										<div
											className="h-full bg-violet-400 rounded-full"
											style={{ width: i === 0 ? "82%" : i === 1 ? "45%" : "25%" }}
										/>
									</div>
								</div>
							))}
						</div>
					</div>
				</div>
			</div>
		</div>
	</BrowserFrame>
);

export default AnalyticsMock;
