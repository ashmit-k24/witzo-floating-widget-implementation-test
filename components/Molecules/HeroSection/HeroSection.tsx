"use client";
import AnimatedButton from "@/components/Atoms/AnimatedButton/animatedButton";
import Lottie from "react-lottie-player";
import BannerJson from "../../../public/assets/json/banner.json";

export default function HeroSection() {
	return (
		<section
			className="h-auto 
         bg-[url('/assets/Banner_image.webp')] bg-center bg-no-repeat bg-cover sec-padding block md:hidden"
		>
			<div className="container relative ">
				<h1 className="text-white text-center mt-8 !text-[32px] font-bold">AI Agent Development Company</h1>
				<Lottie
					loop
					animationData={BannerJson}
					play
					className="
						h-auto w-full
						object-contain
						transition
						p-8
					"
				/>

				<div className="content overflow-x-hidden">
					<div className="flex flex-col md:flex-row justify-between items-center w-full">
						<div className="left-content">
							<p className="text-white text-base text-center">
								Ready to power your business with smart AI agents? Join Witzo’s waitlist today and be among the first to
								experience innovation that is shaping the future of business operations. Don’t miss out - join the
								waitlist today!
							</p>
						</div>
						<div className="right-content flex gap-7 mt-5 justify-end">
							<AnimatedButton href="/contact-us" variant="filled" className=" border-none bg-white/13 backdrop-blur-lg">
								Build for me
							</AnimatedButton>
						</div>
					</div>
				</div>
			</div>

			{/* <div className="container relative hidden md:block">
				<Lottie
					loop
					animationData={BannerJson}
					play
					className="
						h-[500px] w-[500px]
						object-contain
						transition
						p-6
						mx-auto
					"
				/>

				<div className="content absolute bottom-[-60px] left-0 container overflow-x-hidden z-50">
					<div className="flex justify-between items-end w-full">
						<div className="left-content">
							<h1 className="text-white font-bold">
								AI Agent
								<br />
								Development Company
							</h1>
							<p className="text-white text-[24px] mt-3">Built For Smooth Workflow</p>
						</div>
						<div className="right-content  flex gap-7 justify-end">
							<AnimatedButton href="/contact-us" variant="filled" className=" border-none bg-white/13 backdrop-blur-lg">
								Build for me
							</AnimatedButton>
						</div>
					</div>
				</div>
			</div> */}
		</section>
	);
}
