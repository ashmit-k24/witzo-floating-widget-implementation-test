import AnimatedButton from "@/components/Atoms/AnimatedButton/animatedButton";
import { IMAGE_URLS } from "@/constants/images.constants";
import Image from "next/image";
import React from "react";

export default function TrustedBy() {
	return (
		<section className="TrustedBy sec-padding !pt-0 mt-10 md:mt-0">
			<div className="container">
				<div className="flex flex-col border p-5 md:p-8 border-midnightBlue/50 rounded-2xl md:rounded-3xl border-t-0">
					<div className="flex -mt-[36px] md:-mt-[56px]">
						{/* Left decorative line */}
						<div className="w-[50px] md:w-[130px] flex items-center">
							<div className="w-full h-[1px] md:h-[1px] bg-gradient-to-r from-transparent via-midnightBlue to-midnightBlue"></div>
							<div className="w-3 h-3 bg-midnightBlue rounded-full flex-shrink-0"></div>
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
							<div className="w-3 h-3 bg-midnightBlue rounded-full flex-shrink-0"></div>
							<div className="w-full h-[1px] md:h-[1px] bg-gradient-to-l from-transparent via-midnightBlue to-midnightBlue"></div>
						</div>
					</div>
					<div className="flex flex-col md:flex-row gap-1 md:gap-14 md:justify-between md:py-10 md:px-6">
						<div className="md:w-1/2 my-auto">
							<h4 className="section-title-h2 text-midnightBlue capitalize mt-5">Trusted by beta testers</h4>
							<p className="text-content-body-text mt-3">
								Witzo builds AI agents that automatically generate leads, book appointments, and send emails. Ready to
								improve your business efficiency?
								<br /> <b>Contact us today!</b>
							</p>
							<AnimatedButton href="/contact-us" variant="gradient" className="mt-10 ">
								Book Demo
							</AnimatedButton>
						</div>
						<div className="md:w-1/2">
							<Image
								src={IMAGE_URLS.VIDEO}
								alt=""
								height={500}
								width={518}
								className="h-auto lg:h-[400px] w-auto mt-10 md:mt-0 md:ml-auto object-cover rounded-[24px]"
							/>
						</div>
					</div>
				</div>
			</div>
		</section>
	);
}
