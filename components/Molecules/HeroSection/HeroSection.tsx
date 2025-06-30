import AnimatedButton from "@/components/Atoms/AnimatedButton/animatedButton";
import { IMAGE_URLS } from "@/constants/images.constants";
import Image from "next/image";
import React from "react";

export default function HeroSection() {
	return (
		<section
			className="h-auto
         bg-[url('/assets/Banner_image.webp')] bg-center bg-no-repeat bg-cover sec-padding"
		>
			<div className="container relative">
				<Image src={IMAGE_URLS.BOT_IMAGE} height={500} width={583} alt="" className="m-auto p-10" />
				<div className="content absolute -bottom-[50px] left-0 container overflow-x-hidden">
					<div className="flex justify-between items-center w-full">
						<div className="left-content">
							<h1 className="text-white font-bold">
								AI Agent
								<br />
								Development Company
							</h1>
							<p className="text-white text-[24px] mt-4">Built For Smooth Workflow</p>
						</div>
						<div className="right-content  flex gap-7 justify-end">
							<AnimatedButton variant="filled" className=" border-none bg-white/13 backdrop-blur-lg">
								Build for me
							</AnimatedButton>
							<AnimatedButton variant="outline">Watch Demo</AnimatedButton>
						</div>
					</div>
				</div>
			</div>
		</section>
	);
}
