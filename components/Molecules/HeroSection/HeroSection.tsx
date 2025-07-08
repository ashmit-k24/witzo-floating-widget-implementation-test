"use client";
import AnimatedButton from "@/components/Atoms/AnimatedButton/animatedButton";
import React from "react";
import Lottie from "react-lottie-player";
import BannerJson from "../../../public/assets/json/banner.json";

export default function HeroSection() {
	return (
		<section className="h-auto lg:h-screen bg-[url('/assets/Banner_image.webp')] bg-center bg-no-repeat bg-cover">
			{/* for desktop  */}
			<div className="container hidden md:block">
				<Lottie
					loop
					animationData={BannerJson}
					play
					className="
						h-[430px] xl:h-[500px] w-[430px] xl:w-[500px]
						object-contain
						transition
						mx-auto
						pt-20
					"
				/>

				<div className="content md:relative md:bottom-10 lg:bottom-16 xl:bottom-10 overflow-x-hidden z-50">
					<div className="flex justify-between items-end w-full">
						<div className="left-content w-8/12">
							<h1 className="text-white font-bold">
								AI Agent
								<br />
								Development Company
							</h1>
							<p className="text-white mt-3">
								Ready to power your business with smart AI agents? Join Witzo’s waitlist today and be among the first to
								experience innovation that is shaping the future of business operations. Don’t miss out - join the
								waitlist today!{" "}
							</p>
						</div>
						<div className="right-content w-4/12 flex gap-7 justify-end">
							<AnimatedButton href="/contact-us" variant="filled" className=" border-none bg-white/13 backdrop-blur-lg">
								Join The Waitlist
							</AnimatedButton>
						</div>
					</div>
				</div>
			</div>

			{/* for mobile  */}
			<div className="container relative  block md:hidden">
				<h1 className="text-white text-center pt-30 !text-[32px] font-bold">AI Agent Development Company</h1>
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

				<div className="content pb-14 overflow-x-hidden">
					<div className="flex flex-col md:flex-row justify-between items-center w-full">
						<div className="left-content">
							<p className="text-white text-[24px]">Built For Smooth Workflow</p>
						</div>
						<div className="right-content flex gap-7 mt-5 justify-end">
							<AnimatedButton href="/contact-us" variant="filled" className=" border-none bg-white/13 backdrop-blur-lg">
								Join The Waitlist
							</AnimatedButton>
						</div>
					</div>
				</div>
			</div>
		</section>
	);
}
