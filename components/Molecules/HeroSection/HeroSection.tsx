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
			</div>
		</section>
	);
}
