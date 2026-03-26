"use client";

import { ChevronRight, Users } from "lucide-react";
import { Button } from "@/components/ui/button";
import BrowserFrame from "./BrowserFrame";

const CustomizerMock = () => (
	<BrowserFrame title="Widget Customization">
		<div className="flex gap-6 h-full flex-1">
			<div className="w-1/2 space-y-6">
				<div className="space-y-4">
					<div className="space-y-2">
						<div className="text-[10px] font-black text-gray-400 uppercase tracking-widest">Widget Color</div>
						<div className="flex gap-2">
							{["#7C3AED", "#EC4899", "#3B82F6", "#10B981"].map((c, i) => (
								<div
									key={i}
									className="w-8 h-8 rounded-lg cursor-pointer border-2 shadow-sm transition-transform hover:scale-110"
									style={{ backgroundColor: c, borderColor: i === 0 ? "white" : "transparent" }}
								/>
							))}
							<div className="w-8 h-8 rounded-lg bg-gray-50 border border-dashed border-gray-300 flex items-center justify-center text-gray-300 text-xs">
								+
							</div>
						</div>
					</div>
					<div className="space-y-2">
						<div className="text-[10px] font-black text-gray-400 uppercase tracking-widest">Chat Agent Name</div>
						<div className="h-10 w-full bg-gray-50 rounded-xl border border-gray-100 px-4 flex items-center">
							<span className="text-xs text-gray-700 font-bold">Witzo Assistant</span>
						</div>
					</div>
					<div className="space-y-2">
						<div className="text-[10px] font-black text-gray-400 uppercase tracking-widest">Welcome Message</div>
						<div className="h-16 w-full bg-gray-50 rounded-xl border border-gray-100 p-3">
							<span className="text-xs text-gray-500 leading-relaxed">
								Hi there! How can I help you learn about Witzo today?
							</span>
						</div>
					</div>
					<div className="space-y-2">
						<div className="text-[10px] font-black text-gray-400 uppercase tracking-widest">Logo / Image</div>
						<div className="flex items-center gap-3">
							<div className="w-10 h-10 rounded-xl bg-violet-100 border border-violet-200 flex items-center justify-center">
								<Users className="w-5 h-5 text-violet-600" />
							</div>
							<Button variant="outline" className="h-10 text-[10px] font-bold rounded-lg border-gray-100">
								Upload Logo
							</Button>
						</div>
					</div>
				</div>
			</div>
			<div className="w-1/2 border-l border-gray-50 pl-6 flex flex-col relative bg-gray-50/30 rounded-tr-xl">
				<div className="mb-4 text-[10px] font-bold text-gray-400 tracking-widest uppercase">Live Preview</div>
				<div className="flex-1 flex items-end justify-center pb-4">
					<div className="w-56 bg-white rounded-2xl shadow-2xl border border-violet-50 overflow-hidden">
						<div className="bg-violet-600 p-3 flex items-center gap-3">
							<div className="w-8 h-8 rounded-full bg-white flex items-center justify-center text-[10px] font-black text-violet-600">
								W
							</div>
							<div className="flex-1">
								<div className="text-[10px] font-bold text-white">Witzo Assistant</div>
								<div className="flex items-center gap-1">
									<div className="w-1.5 h-1.5 rounded-full bg-emerald-400" />
									<span className="text-[8px] text-violet-100">Online</span>
								</div>
							</div>
						</div>
						<div className="p-4 space-y-3">
							<div className="flex gap-2">
								<div className="w-6 h-6 rounded-full bg-gray-100 shrink-0" />
								<div className="bg-gray-100 p-2 rounded-2xl rounded-tl-none text-[9px] text-gray-600 leading-relaxed font-medium">
									Hello! How can I help you today?
								</div>
							</div>
							<div className="flex gap-2 justify-end">
								<div className="bg-violet-50 p-2 rounded-2xl rounded-br-none text-[9px] text-violet-700 leading-relaxed font-bold">
									Pricing plans?
								</div>
							</div>
							<div className="mt-4 pt-4 border-t border-gray-50 flex gap-2">
								<div className="flex-1 h-7 bg-gray-50 rounded-full border border-gray-100 px-3 flex items-center">
									<span className="text-[8px] text-gray-300">Type a message...</span>
								</div>
								<div className="w-7 h-7 bg-violet-600 rounded-full flex items-center justify-center shadow-lg shadow-violet-100">
									<ChevronRight className="w-3 h-3 text-white" />
								</div>
							</div>
						</div>
					</div>
				</div>
			</div>
		</div>
	</BrowserFrame>
);

export default CustomizerMock;
