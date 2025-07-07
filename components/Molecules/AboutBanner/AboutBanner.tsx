import AnimatedButton from "@/components/Atoms/AnimatedButton/animatedButton";
import React from "react";

export default function AboutBanner() {
	return (
		<section
			className="sec-padding  relative z-10 bg-black
            before:content-[''] before:absolute before:w-full before:-top-[70%] before:h-[170%]
            before:bg-[url('/assets/VoiceAgent/bg-element.webp')] before:bg-no-repeat before:bg-top before:bg-cover before:z-[-10]"
		>
			<div className="container">
				<div className="flex items-center justify-center max-w-[893px] mx-auto mt-16">
					<div className="flex-1 flex items-center">
						<div className="w-full h-px bg-gradient-to-r from-transparent via-white to-white"></div>
						<div className="w-2 h-2 bg-white rounded-full flex-shrink-0"></div>
					</div>

					<div className="mx-[16px]">
						<div className="p-[1px] rounded-full bg-gradient-to-r from-[#F9DAC3] via-[#FE4D3A] to-[#7908FB] hover:shadow-lg transition-all duration-300">
							<button className="bg-black text-white px-[32px] py-[12.5px] rounded-full font-normal text-sm md:text-base hover:bg-gradient-to-r from-[#F9DAC3] via-[#FE4D3A] to-[#7908FB] transition-all duration-300 ease-in-out transform hover:scale-105 focus:outline-none w-full">
								About WITZO
							</button>
						</div>
					</div>

					<div className="flex-1 flex items-center">
						<div className="w-2 h-2 bg-white rounded-full flex-shrink-0"></div>
						<div className="w-full h-px bg-gradient-to-l from-transparent via-white to-white"></div>
					</div>
				</div>

				<h2 className="section-title-h2 text-center text-white mt-10">
					We take your digital transformation to the next level with our customized AI agent development solutions.
				</h2>
				<div className="flex justify-center mt-10">
					<AnimatedButton variant="filled" href="/contact-us" className="text-white">
						Get Free Demo!
					</AnimatedButton>
				</div>
			</div>
		</section>
	);
}
