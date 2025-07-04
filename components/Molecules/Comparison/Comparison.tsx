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

				{/* Horizontal scroll wrapper */}
				<div className="mx-auto overflow-x-auto overscroll-x-auto px-4">
					<div className="flex flex-col">
						<div className="inline-grid grid-cols-[40%_30%_30%] min-w-max mt-10 lg:mt-20 items-center">
							<div>
								<h3 className="text-[18px] md:text-[20px] lg:text-[24px] text-center font-semibold">FEATURES</h3>
							</div>
							<div>
								<Image className="mx-auto" src={IMAGE_URLS.COMPARISON_LOGO} height={48} width={140} alt="" />
							</div>
							<div>
								<h3 className="text-[18px] md:text-[20px] lg:text-[24px] text-center font-semibold">OTHER PLATFORMS</h3>
							</div>
						</div>

						<div className="inline-grid grid-cols-[40%_30%_30%] min-w-max border border-[#D7D7D7] rounded-3xl mt-5 items-center">
							<div className="border-r border-[#D7D7D7]">
								<ul>
									{[
										"Custom AI Strategy per Client",
										"End-to-End Support",
										"Product Demo Access",
										"Cross-Industry Agent Expertise",
										"Real-Time Data + Integration Focus",
									].map((text, i) => (
										<li
											key={i}
											className={`h-[80px] lg:h-[90px] flex items-center px-3 md:px-7 lg:px-10 font-medium text-base md:text-[18px] lg:text-[20px] text-[#222222] font-DMSans ${i < 4 ? "border-b border-[#D7d7d7]" : ""}`}
										>
											{text || ""}
										</li>
									))}
								</ul>
							</div>

							<div className="border-r border-[#D7D7D7]">
								<ul>
									{[...Array(5)].map((_, i) => (
										<li
											key={i}
											className={`h-[80px] lg:h-[90px] px-10 font-medium text-[20px] font-DMSans flex gap-5 justify-center items-center ${i < 4 ? "border-b border-[#D7d7d7]" : ""}`}
										>
											<span
												className="
                        w-7 h-7 rounded-full
                        flex items-center justify-center
                        text-white text-[16px] font-bold
                        bg-[linear-gradient(135deg,#F9DAC3_0%,#FE4D3A_28.89%,#BD23A1_62.71%,#7908FB_100.44%,#471791_129.71%)]
                      "
											>
												✓
											</span>
											<span className="text-[20px] font-medium text-[#01091a]">Yes</span>
										</li>
									))}
								</ul>
							</div>

							<div>
								<ul>
									{[...Array(5)].map((_, i) => (
										<li
											key={i}
											className={`h-[80px] lg:h-[90px] px-10 font-medium text-[20px] font-DMSans flex items-center justify-center gap-5 ${i < 4 ? "border-b border-[#D7d7d7]" : ""}`}
										>
											<Image
												src={IMAGE_URLS.VECTORNO}
												height={30}
												width={30}
												className="h-[24px] w-[24px] object-contain"
												alt="No icon"
											/>
											<span className="text-[20px] font-medium text-[#9e9e9e]">No</span>
										</li>
									))}
								</ul>
							</div>
						</div>
					</div>
				</div>
			</div>
		</section>
	);
}
