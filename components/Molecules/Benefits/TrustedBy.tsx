import AnimatedButton from "@/components/Atoms/AnimatedButton/animatedButton";
import React from "react";

export default function TrustedBy() {
	return (
		<section className="mt-40">
			<div className="container">
				<div className="flex flex-col border p-8 border-white/45 rounded-3xl border-t-0">
					<div className="flex -mt-[55px]">
						{/* Left decorative line */}
						<div className="w-[130px] flex items-center">
							<div className="w-full  h-[1px] bg-gradient-to-r from-transparent via-white to-white"></div>
							<div className="w-3 h-3 bg-white rounded-full flex-shrink-0"></div>
						</div>

						{/* Central button */}
						<div className="mx-6">
							<div className="p-[1px] rounded-full bg-gradient-to-r from-[#F9DAC3] via-[#FE4D3A] to-[#7908FB] hover:shadow-lg transition-all duration-300">
								<button className="bg-[#230B40] text-white px-8 py-[10px] rounded-full font-normal text-base hover:bg-gradient-to-r from-[#F9DAC3] via-[#FE4D3A] to-[#7908FB] transition-all duration-300 ease-in-out transform hover:scale-105 focus:outline-none w-full">
									Explore Our AI Agents
								</button>
							</div>
						</div>

						{/* Right decorative line */}
						<div className="flex-1 flex items-center">
							<div className="w-3 h-3 bg-white rounded-full flex-shrink-0"></div>
							<div className="w-full h-[1px] bg-gradient-to-l from-transparent via-white to-white"></div>
						</div>
					</div>
					<div className="flex flex-col py-14 px-6">
						<div className="w-1/2">
							<h2 className="section-title-h2 text-white capitalize mt-5">Trusted by beta testers</h2>
							<p className="text-white mt-3">
								Witzo builds AI agents that automatically generate leads, book appointments, and send emails. Ready to
								improve your business efficiency?
							</p>
							<AnimatedButton href="/" variant="gradient" className="mt-10 text-white">
								Book Demo
							</AnimatedButton>
						</div>
						<div className="w-1/2"></div>
					</div>
				</div>
			</div>
		</section>
	);
}
