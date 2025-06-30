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

				<div className="grid grid-cols-3 mt-20 items-center">
					<div className="col ">
						<h3 className="text-center">FEATURES</h3>
					</div>
					<div className="col">
						<Image className="mx-auto" src={IMAGE_URLS.COMPARISON_LOGO} height={48} width={140} alt="" />
					</div>
					<div className="col">
						<h3 className="text-center">OTHER PLATFORMS</h3>
					</div>
				</div>
				<div className="grid grid-cols-3 border border-[#D7D7D7] rounded-3xl mt-5 items-center">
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
					<div className="col border-r border-[#D7D7D7]"></div>
					<div className="col "></div>
				</div>
			</div>
		</section>
	);
}
