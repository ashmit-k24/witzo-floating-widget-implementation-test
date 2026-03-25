"use client";

import { motion } from "framer-motion";
import { ArrowUp, ChevronRight, Globe } from "lucide-react";
import Image from "next/image";
import { IMAGE_URLS } from "@/constants/images.constants";

export default function AnimatedLoginChat() {
	return (
		<div className="absolute inset-0 z-10 flex flex-col justify-end pb-20 px-6 sm:px-10 lg:px-8 xl:px-12 overflow-hidden pointer-events-none ">
			{/* Floating Stars Top Left */}
			<motion.div
				initial={{ opacity: 0, scale: 0 }}
				animate={{ opacity: [0.5, 1, 0.5], scale: [0.8, 1, 0.8] }}
				transition={{ duration: 2.5, repeat: Infinity, ease: "easeInOut" }}
				className="absolute top-[15%] left-[20%] text-white"
			>
				<svg width="32" height="32" viewBox="0 0 24 24" fill="currentColor" xmlns="http://www.w3.org/2000/svg">
					<path d="M12 0L13.5 8.5L22 10L13.5 11.5L12 20L10.5 11.5L2 10L10.5 8.5L12 0Z" />
				</svg>
			</motion.div>
			<motion.div
				initial={{ opacity: 0, scale: 0 }}
				animate={{ opacity: [0.5, 1, 0.5], scale: [0.8, 1, 0.8] }}
				transition={{ duration: 2, repeat: Infinity, ease: "easeInOut", delay: 1 }}
				className="absolute top-[22%] left-[10%] text-white"
			>
				<svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor" xmlns="http://www.w3.org/2000/svg">
					<path d="M12 0L13.5 8.5L22 10L13.5 11.5L12 20L10.5 11.5L2 10L10.5 8.5L12 0Z" />
				</svg>
			</motion.div>

			<div className="flex flex-col w-full max-w-[420px] mx-auto gap-2">
				{/* User Message */}
				<motion.div
					initial={{ opacity: 0, x: 20, scale: 0.95 }}
					animate={{ opacity: 1, x: 0, scale: 1 }}
					transition={{ type: "spring", stiffness: 100, damping: 15, mass: 1, delay: 0.4 }}
					className="self-end bg-white rounded-full flex items-center shadow-lg py-1.5 pl-5 mb-4 pr-2 max-w-[90%] pointer-events-auto"
				>
					<span className="text-[#1a1a1a] text-xs font-medium mr-3">Can i book a meeting with sales ?</span>
					<div className="w-8 h-8 rounded-full overflow-hidden shrink-0 bg-gray-200">
						<Image
							src={IMAGE_URLS.LOGIN_GIRL}
							alt="User"
							width={24}
							height={24}
							className="object-cover w-full h-full"
						/>
					</div>
				</motion.div>

				{/* Bot Message 1 */}
				<motion.div
					initial={{ opacity: 0, x: -20, scale: 0.95 }}
					animate={{ opacity: 1, x: 0, scale: 1 }}
					transition={{ type: "spring", stiffness: 100, damping: 15, mass: 1, delay: 0.7 }}
					className="self-start bg-white rounded-full flex items-center shadow-lg py-1.5 pr-5 pl-2 max-w-[90%]"
				>
					<div className="w-8 h-8 rounded-full bg-gray-100 shrink-0 flex items-center justify-center mr-3">
						<Image src={IMAGE_URLS.WITZO_LOGO} alt="Bot" width={16} height={16} className="object-contain" />
					</div>
					<span className="text-[#1a1a1a] text-xs font-medium">Sure! please select a date & time below</span>
				</motion.div>

				{/* Bot Button */}
				<motion.div
					initial={{ opacity: 0, x: -20, scale: 0.95 }}
					animate={{ opacity: 1, x: 0, scale: 1 }}
					transition={{ type: "spring", stiffness: 100, damping: 15, mass: 1, delay: 1.0 }}
					className="self-start bg-white rounded-full flex items-center shadow-lg py-1.5 pr-4 pl-2 max-w-[90%] pointer-events-auto hover:bg-gray-50 cursor-pointer"
				>
					<div className="w-8 h-8 rounded-full bg-gray-100 shrink-0 flex items-center justify-center mr-3">
						<Image src={IMAGE_URLS.WITZO_LOGO} alt="Bot" width={16} height={16} className="object-contain" />
					</div>
					<span className="text-[#1a1a1a] text-xs font-bold mr-2">Select Date & Time</span>
					<ChevronRight size={14} className="text-black" strokeWidth={3} />
				</motion.div>

				{/* Input Box */}
				<motion.div
					initial={{ opacity: 0, y: 20 }}
					animate={{ opacity: 1, y: 0 }}
					transition={{ type: "spring", stiffness: 100, damping: 15, mass: 1, delay: 0.1 }}
					className="w-full mt-2 bg-[linear-gradient(180deg,#7E0AF5_0%,#F4464A_100%)] p-[2px] rounded-full shadow-2xl pointer-events-auto"
				>
					<div className="w-full bg-white rounded-full flex items-center py-2 px-4 justify-between min-h-[50px] h-full">
						<span className="bg-clip-text text-transparent pl-1 bg-[linear-gradient(45deg,#7E0AF5_0%,#F4464A_100%)] text-[14px] font-medium opacity-80">
							Send a message...
						</span>

						<div className="flex items-center gap-3">
							{/* Globe EN */}
							<div className="flex items-center gap-1.5 bg-[#f4f4f5] px-2.5 py-1.5 rounded-full border border-gray-200">
								<Globe size={14} className="text-gray-600" />
								<span className="text-gray-700 text-[11px] font-bold">EN</span>
							</div>

							{/* Send Button */}
							<div className="w-8 h-8 rounded-full bg-[linear-gradient(180deg,#7E0AF5_0%,#F4464A_100%)] flex items-center justify-center shrink-0 cursor-pointer hover:opacity-90 transition-opacity">
								<ArrowUp size={16} className="text-white" strokeWidth={3} />
							</div>
						</div>
					</div>
				</motion.div>
			</div>
		</div>
	);
}
