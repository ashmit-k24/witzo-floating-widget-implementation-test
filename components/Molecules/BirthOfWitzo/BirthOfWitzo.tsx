import { IMAGE_URLS } from "@/constants/images.constants";
import Image from "next/image";
import React from "react";

export default function BirthOfWitzo() {
	return (
		<section className="sec-padding">
			<div className="container">
				<div className="flex flex-col md:flex-row gap-x-20">
					<div className="w-full md:w-1/2 order-2 md:order-1">
						<Image
							src={IMAGE_URLS.BIRTH_OF_WITZO}
							alt=""
							height={1000}
							width={1000}
							className="w-full object-cover rounded-[16px] md:rounded-[24px] mt-10 md:mt-0"
						/>
					</div>
					<div className="w-full md:w-1/2 my-auto order-1 md:order-2">
						<h2 className="section-title-h2 mb-3 md:mb-5 mt-5 md:mt-auto">The Birth of Witzo </h2>
						<p className="text-content-body-text mb-2">
							Since 2013, our goal has been to help businesses like yours in their digital transformation journey, hence
							we started Webomindapps. In the past 12 years, we have built our expertise in services ranging from web
							development, web design, e-commerce development, and UI/UX development to customized web app development,
							CMS development, and digital marketing. With over 2000 projects successfully delivered across 25+
							countries, we are the leading web development company in Bangalore.
						</p>
						<p className="text-content-body-text">
							As innovation drives the industries forward, we want to help businesses be at the forefront of the digital
							world. That’s why, we are proud to introduce Witzo, a one-stop solution for businesses looking to optimize
							their operations with AI agents. Backed by a team of certified AI experts and experienced developers, we
							provide AI agent development solutions that transform the way businesses function.
						</p>
					</div>
				</div>
			</div>
		</section>
	);
}
