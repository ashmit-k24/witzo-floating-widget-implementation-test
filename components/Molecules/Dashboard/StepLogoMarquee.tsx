"use client";

import React from "react";
import Image from "next/image";
import Marquee from "react-fast-marquee";
import { IMAGE_URLS } from "@/constants/images.constants";

/* -------------------------------------------------------------------------- */
/* Logo Config                                                                 */
/* -------------------------------------------------------------------------- */

const MARQUEE_ROWS: { direction: "left" | "right"; logos: { src: string; alt: string }[] }[] = [
	{
		direction: "left",
		logos: [
			{ src: IMAGE_URLS.NEXT_JS, alt: "Next.js" },
			{ src: IMAGE_URLS.GODADDY, alt: "GoDaddy" },
			{ src: IMAGE_URLS.GOOGLE_SITE, alt: "Google Sites" },
			{ src: IMAGE_URLS.SHOPIFY, alt: "Shopify" },
			{ src: IMAGE_URLS.FRAMER, alt: "Framer" },
			{ src: IMAGE_URLS.HTML, alt: "HTML" },
		],
	},
	{
		direction: "right",
		logos: [
			{ src: IMAGE_URLS.WEEBLY, alt: "Weebly" },
			{ src: IMAGE_URLS.WOOCOMMERCE, alt: "WooCommerce" },
			{ src: IMAGE_URLS.WORDPRESS, alt: "WordPress" },
			{ src: IMAGE_URLS.WIX, alt: "Wix" },
			{ src: IMAGE_URLS.BLOGGER, alt: "Blogger" },
			{ src: IMAGE_URLS.GODADDY, alt: "GoDaddy" },
		],
	},
	{
		direction: "left",
		logos: [
			{ src: IMAGE_URLS.FRAMER, alt: "Framer" },
			{ src: IMAGE_URLS.HTML, alt: "HTML" },
			{ src: IMAGE_URLS.NEXT_JS, alt: "Next.js" },
			{ src: IMAGE_URLS.SHOPIFY, alt: "Shopify" },
			{ src: IMAGE_URLS.WEEBLY, alt: "Weebly" },
			{ src: IMAGE_URLS.WOOCOMMERCE, alt: "WooCommerce" },
		],
	},
];

/* -------------------------------------------------------------------------- */
/* Reusable Logo Card                                                          */
/* -------------------------------------------------------------------------- */

type LogoItemProps = {
	src: string;
	alt: string;
};

const LogoItem = ({ src, alt }: LogoItemProps) => (
	<div className="mx-2 md:mx-3 h-[70px] md:h-[78px] w-[122px] md:w-[175px] flex items-center justify-center rounded-[30px] z-30  border border-white/10 shrink-0 bg-white/20">
		<div className="relative w-[100px] md:w-[130px] h-[48px] md:h-[52px]">
			<Image src={src} alt={alt} fill sizes="(max-width: 768px) 100px, 130px" className="object-contain" unoptimized />
		</div>
	</div>
);

/* -------------------------------------------------------------------------- */
/* StepLogoMarquee                                                             */
/* -------------------------------------------------------------------------- */

export default function StepLogoMarquee() {
	return (
		<section className="w-full overflow-hidden">
			{MARQUEE_ROWS.map((row, rowIndex) => (
				<div key={rowIndex} className="mt-5">
					<Marquee speed={45} gradient={false} pauseOnHover direction={row.direction} loop={0}>
						{row.logos.map((logo, logoIndex) => (
							<LogoItem key={`${rowIndex}-${logoIndex}`} src={logo.src} alt={logo.alt} />
						))}
					</Marquee>
				</div>
			))}
		</section>
	);
}
