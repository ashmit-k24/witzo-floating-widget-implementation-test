"use client";
import { IMAGE_URLS } from "@/constants/images.constants";
import Image from "next/image";
import React from "react";

export default function Comparison() {
	return (
		<section className="sec-padding !pt-0">
			<div className="container">
				<p
					className="
                        text-base
                        font-semibold
                        bg-clip-text
                        uppercase
                        text-center
                        text-transparent
                        bg-[linear-gradient(0deg,#F9DAC3_-5.59%,#FE4D3A_28.89%,#BD23A1_62.71%,#7908FB_100.44%,#471791_129.71%)]
                    "
				>
					Comparison
				</p>
				<h2 className="section-title-h2 text-center mt-3">What Makes Our Witzo Different?</h2>

				<div className="grid grid-cols-[46%_27%_27%] mt-20 items-center">
					<div className="col ">
						<h3 className="text-[28px] text-center font-medium">FEATURES</h3>
					</div>
					<div className="col">
						<Image className="mx-auto" src={IMAGE_URLS.COMPARISON_LOGO} height={48} width={140} alt="" />
					</div>
					<div className="col">
						<h3 className="text-[28px] text-center font-medium">OTHER PLATFORMS</h3>
					</div>
				</div>
				<div className="grid grid-cols-[46%_27%_27%]  border border-[#D7D7D7] rounded-3xl mt-5 items-center">
					<div className="col border-r border-[#D7D7D7]">
						<ul>
							<li className="py-[25px] px-10 font-medium text-[20px] text-[#222222] font-DMSans border-b border-[#D7d7d7]">
								Custom AI Strategy per Client
							</li>
							<li className="py-[25px] px-10 font-medium text-[20px] text-[#222222] font-DMSans border-b border-[#D7d7d7]">
								End-to-End Support
							</li>
							<li className="py-[25px] px-10 font-medium text-[20px] text-[#222222] font-DMSans border-b border-[#D7d7d7]">
								Product Demo Access
							</li>
							<li className="py-[25px] px-10 font-medium text-[20px] text-[#222222] font-DMSans border-b border-[#D7d7d7]">
								Cross-Industry Agent Expertise
							</li>
							<li className="py-[25px] px-10 font-medium text-[20px] text-[#222222] font-DMSans ">
								Real-Time Data + Integration Focus
							</li>
						</ul>
					</div>
					<div className="col border-r border-[#D7D7D7]">
						<ul>
							<li className="py-[24px] px-10 font-medium text-[20px] text-[#222222] font-DMSans border-b border-[#D7d7d7] flex gap-2 justify-center items-centercenter">
								<span
									className="
											w-8 h-8 rounded-full
											flex items-center justify-center
											text-white text-[16px] font-bold
											bg-[linear-gradient(135deg,#F9DAC3_0%,#FE4D3A_28.89%,#BD23A1_62.71%,#7908FB_100.44%,#471791_129.71%)]
										"
								>
									✓
								</span>
								<span className="text-[20px] font-medium text-[#01091a]">Yes</span>
							</li>
							<li className="py-[24px] px-10 font-medium text-[20px] text-[#222222] font-DMSans border-b border-[#D7d7d7] flex gap-2 justify-center items-centercenter">
								<span
									className="
											w-8 h-8 rounded-full
											flex items-center justify-center
											text-white text-[16px] font-bold
											bg-[linear-gradient(135deg,#F9DAC3_0%,#FE4D3A_28.89%,#BD23A1_62.71%,#7908FB_100.44%,#471791_129.71%)]
										"
								>
									✓
								</span>
								<span className="text-[20px] font-medium text-[#01091a]">Yes</span>
							</li>
							<li className="py-[24px] px-10 font-medium text-[20px] text-[#222222] font-DMSans border-b border-[#D7d7d7] flex gap-2 justify-center items-centercenter">
								<span
									className="
											w-8 h-8 rounded-full
											flex items-center justify-center
											text-white text-[16px] font-bold
											bg-[linear-gradient(135deg,#F9DAC3_0%,#FE4D3A_28.89%,#BD23A1_62.71%,#7908FB_100.44%,#471791_129.71%)]
										"
								>
									✓
								</span>
								<span className="text-[20px] font-medium text-[#01091a]">Yes</span>
							</li>
							<li className="py-[24px] px-10 font-medium text-[20px] text-[#222222] font-DMSans border-b border-[#D7d7d7] flex gap-2 justify-center items-centercenter">
								<span
									className="
											w-8 h-8 rounded-full
											flex items-center justify-center
											text-white text-[16px] font-bold
											bg-[linear-gradient(135deg,#F9DAC3_0%,#FE4D3A_28.89%,#BD23A1_62.71%,#7908FB_100.44%,#471791_129.71%)]
										"
								>
									✓
								</span>
								<span className="text-[20px] font-medium text-[#01091a]">Yes</span>
							</li>
							<li className="py-[24px] px-10 font-medium text-[20px] text-[#222222] font-DMSans flex gap-2 justify-center items-centercenter">
								<span
									className="
											w-8 h-8 rounded-full
											flex items-center justify-center
											text-white text-[16px] font-bold
											bg-[linear-gradient(135deg,#F9DAC3_0%,#FE4D3A_28.89%,#BD23A1_62.71%,#7908FB_100.44%,#471791_129.71%)]
										"
								>
									✓
								</span>
								<span className="text-[20px] font-medium text-[#01091a]">Yes</span>
							</li>
						</ul>
					</div>
					<div className="col border-[#D7D7D7]">
						<ul>
							<li className="py-[24px] px-10 font-medium text-[20px] text-[#222222] font-DMSans border-b border-[#D7d7d7] flex items-center justify-center gap-2">
								<img src="/assets/VectorNo.png" alt="" />
								<span className="text-[20px] font-medium text-[#9e9e9e]">No</span>
							</li>
							<li className="py-[24px] px-10 font-medium text-[20px] text-[#222222] font-DMSans border-b border-[#D7d7d7] flex items-center justify-center gap-2">
								<img src="/assets/VectorNo.png" alt="" />
								<span className="text-[20px] font-medium text-[#9e9e9e]">No</span>
							</li>
							<li className="py-[24px] px-10 font-medium text-[20px] text-[#222222] font-DMSans border-b border-[#D7d7d7] flex items-center justify-center gap-2">
								<img src="/assets/VectorNo.png" alt="" />
								<span className="text-[20px] font-medium text-[#9e9e9e]">No</span>
							</li>
							<li className="py-[24px] px-10 font-medium text-[20px] text-[#222222] font-DMSans border-b border-[#D7d7d7] flex items-center justify-center gap-2">
								<img src="/assets/VectorNo.png" alt="" />
								<span className="text-[20px] font-medium text-[#9e9e9e]">No</span>
							</li>
							<li className="py-[24px] px-10 font-medium text-[20px] text-[#222222] font-DMSans flex items-center justify-center gap-2">
								<img src="/assets/VectorNo.png" alt="" />
								<span className="text-[20px] font-medium text-[#9e9e9e]">No</span>
							</li>
						</ul>
					</div>
				</div>
			</div>
		</section>
	);
}
