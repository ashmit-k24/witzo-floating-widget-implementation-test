"use client";

import ShinyText from "@/components/ShinyText";
import { Button } from "@/components/ui/button";
import { IMAGE_URLS } from "@/constants/images.constants";
import Image from "next/image";

import { useMediaQuery } from "react-responsive";
export default function HeroSection() {
	const isMobile = useMediaQuery({ query: "(max-width: 768px)" });

	const shiny_text = `More Than Chat.\nAn AI Agent That\nDelivers`;
	const shiny_text_mobile = `More Than Chat.An AI Agent That Delivers`;
	return (
		<section className="HeroSection sec-padding w-full relative overflow-hidden">
			{/* TOP RIGHT GRADIENT */}
			<div
				className="
					absolute
					top-[-18%] right-[5%]
					w-[240px] md:w-[317px]
					h-[437px]
					rotate-[45deg]
					opacity-[0.4]
					blur-[120px]
					-z-0
					bg-[linear-gradient(340.09deg,_#F9DAC3_2.55%,_#FE4D3A_24.89%,_#BD23A1_46.81%,_#7908FB_71.26%,_#471791_90.23%)]


				"
			/>

			{/* BOTTOM LEFT GRADIENT */}
			<div
				className="
					absolute
					bottom-[-400px] left-[6%]
					w-[317px]
					h-[759px]
					rotate-[82deg]
					opacity-[0.4]
					blur-[160px]
					-z-0
					bg-[linear-gradient(340.09deg,_#F9DAC3_2.55%,_#FE4D3A_24.89%,_#BD23A1_46.81%,_#7908FB_71.26%,_#471791_90.23%)]
				"
			/>

			<div className="wrapper pt-15 md:pt-10">
				<div className="container relative z-10 flex flex-col md:flex-row">
					<div className="w-full md:w-6/12 pr-0 md:pr-20">
						<h1 className="section-title-h1 font-[700]">
							<ShinyText
								text={isMobile ? shiny_text_mobile : shiny_text}
								direction="right"
								speed={2.2}
								spread={120}
								yoyo={false}
								pauseOnHover={false}
								color="#202020"
								shineColor="#8F8F8F"
								className="shiny-inline whitespace-pre-line"
							/>

							<span className="inline-block align-baseline ml-2 translate-y-[4px]">
								<Image
									src={IMAGE_URLS.ANGRY_FACE}
									alt="Hero Emoji"
									width={70}
									height={70}
									className="inline-block align-baseline w-[30px] h-[30px] md:w-[50px] md:h-[50px] xl:w-[70px] xl:h-[70px]"
								/>
							</span>
						</h1>
						<p className="pt4">
							AI Agent instantly learns from your website and uses that knowledge to answer visitor questions —
							automatically.
						</p>
						<div className="buttons-section flex flex-wrap gap-6 md:gap-0 mt-10 md:mt-15">
							<Button>Train Your Agent</Button>
							<Button variant="link" className="text-black font-normal">
								<span className="pr-2">
									<Image src={IMAGE_URLS.CREDIT_CARD} alt="Hero Section Image" width={22} height={19} />
								</span>
								No credit card required
							</Button>
						</div>
					</div>
					<div className="w-full md:w-6/12">
						<div className="img-container pt-6 md:pt-0">
							<Image
								src={IMAGE_URLS.HERO_SECTION}
								alt="Hero Section Image"
								width={500}
								height={500}
								className="w-full h-full object-cover"
							/>
						</div>
					</div>
				</div>
			</div>
		</section>
	);
}
