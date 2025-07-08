import AnimatedButton from "@/components/Atoms/AnimatedButton/animatedButton";
import { IMAGE_URLS } from "@/constants/images.constants";
import Image from "next/image";
import React from "react";

export default function TrustedBy() {
	return (
		<section className="mt-40">
			<div className="container">
				<div className="flex flex-col border p-5 md:p-8 border-white/45 rounded-2xl md:rounded-3xl border-t-0">
					<div className="flex -mt-[36px] md:-mt-[55px]">
						{/* Left decorative line */}
						<div className="w-[50px] md:w-[130px] flex items-center">
							<div className="w-full h-[0.5px] md:h-[1px] bg-gradient-to-r from-transparent via-white to-white"></div>
							<div className="w-3 h-3 bg-white rounded-full flex-shrink-0"></div>
						</div>

						{/* Central button */}
						<div className="mx-3 md:mx-6">
							<div className="p-[1px] rounded-full bg-gradient-to-r from-[#F9DAC3] via-[#FE4D3A] to-[#7908FB] hover:shadow-lg transition-all duration-300">
								<button className="bg-[#230B40] text-white px-4 md:px-8 py-[6px] md:py-[10px] rounded-full font-normal text-[12px] md:text-base hover:bg-gradient-to-r from-[#F9DAC3] via-[#FE4D3A] to-[#7908FB] transition-all duration-300 ease-in-out transform hover:scale-105 focus:outline-none w-full">
									Explore Our AI Agents
								</button>
							</div>
						</div>

						{/* Right decorative line */}
						<div className="flex-1 flex items-center">
							<div className="w-3 h-3 bg-white rounded-full flex-shrink-0"></div>
							<div className="w-full h-[0.5px] md:h-[1px] bg-gradient-to-l from-transparent via-white to-white"></div>
						</div>
					</div>
					<div className="flex flex-col md:flex-row justify-between py-14 md:px-6">
						<div className="md:w-1/2 my-auto">
							<h2 className="section-title-h2 text-white capitalize mt-5">Trusted by beta testers</h2>
							<p className="text-white mt-3">
								Witzo builds AI agents that automatically generate leads, book appointments, and send emails. Ready to
								improve your business efficiency?
							</p>
							<AnimatedButton href="/contact-us" variant="gradient" className="mt-10 text-white">
								Book Demo
							</AnimatedButton>
						</div>
						<div className="md:w-1/2">
							<Image
								src={IMAGE_URLS.VIDEO}
								alt=""
								height={318}
								width={518}
								className="h-auto w-auto object-cover rounded-[24px]"
							/>
						</div>
					</div>
				</div>
			</div>
		</section>
	);
}
