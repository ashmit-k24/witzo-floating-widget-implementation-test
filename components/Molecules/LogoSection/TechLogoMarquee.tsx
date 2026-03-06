import FadeInUp from "@/components/Animations/FadeInUp";
import { IMAGE_URLS } from "@/constants/images.constants";
import Image from "next/image";
import React from "react";
import Marquee from "react-fast-marquee";

const LogoPill = ({ src, alt }: { src: string; alt: string }) => (
	<div className="flex items-center justify-center bg-[#131315] h-[48px] lg:h-[54px] w-[140px] lg:w-[178px] mx-1 border border-[#222226] rounded-full py-4 px-5 relative group overflow-hidden shadow-[0_8px_32px_rgba(0,0,0,0.6)] transition-all duration-500 hover:border-[#3a3a40] hover:bg-[#1a1a1d]">
		{/* Premium highlight pulse effect on hover */}
		<div className="absolute inset-0 bg-gradient-to-tr from-[#ffffff05] to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />

		{/* Top Edge Highlight */}
		<div className="absolute inset-x-0 top-0 h-[1px] bg-gradient-to-r from-transparent via-white/10 to-transparent opacity-60" />

		<Image
			src={src}
			alt={alt}
			width={150}
			height={22}
			className="w-auto h-[22px] object-contain transition-all duration-700"
		/>
	</div>
);

const TechLogoMarquee: React.FC = () => {
	const row1 = [
		{ src: IMAGE_URLS.NEXT_JS_LOGO, alt: "Next.js" },
		{ src: IMAGE_URLS.GODADDY_LOGO, alt: "GoDaddy" },
		{ src: IMAGE_URLS.SHOPIFY_LOGO, alt: "Shopify" },
		{ src: IMAGE_URLS.FRAMER_LOGO, alt: "Framer" },
	];

	const row2 = [
		{ src: IMAGE_URLS.WOOCOMMERCE_LOGO, alt: "WooCommerce" },
		{ src: IMAGE_URLS.GOOGLE_SITE_LOGO, alt: "Google Sites" },
		{ src: IMAGE_URLS.WEEBLY_LOGO, alt: "Weebly" },
		{ src: IMAGE_URLS.HTML_LOGO, alt: "HTML" },
	];

	const row3 = [
		{ src: IMAGE_URLS.WIX_LOGO, alt: "Wix" },
		{ src: IMAGE_URLS.WOOCOMMERCE_LOGO, alt: "WooCommerce" },
		{ src: IMAGE_URLS.WORDPRESS_LOGO, alt: "WordPress" },
		{ src: IMAGE_URLS.BLOGGER_LOGO, alt: "Blogger" },
	];

	const row4 = [
		{ src: IMAGE_URLS.GODADDY_LOGO, alt: "GoDaddy" },
		{ src: IMAGE_URLS.TUMBLR_LOGO, alt: "Tumblr" },
		{ src: IMAGE_URLS.SQUARESPACE_LOGO, alt: "Squarespace" },
		{ src: IMAGE_URLS.NEXT_JS_LOGO, alt: "Next.js" },
	];

	return (
		<section className="tech-logo-marquee-section pt-[30px] overflow-hidden flex flex-col items-center">
			<div className="flex flex-col gap-3 md:gap-4 w-full">
				<FadeInUp delay={0.4}>
					<Marquee speed={50} direction="left" gradient={false} autoFill>
						<div className="flex">
							{row1.map((logo, index) => (
								<LogoPill key={`row1-${index}`} src={logo.src} alt={logo.alt} />
							))}
						</div>
					</Marquee>
				</FadeInUp>

				<FadeInUp delay={0.5}>
					<Marquee speed={45} direction="right" gradient={false} autoFill>
						<div className="flex">
							{row2.map((logo, index) => (
								<LogoPill key={`row2-${index}`} src={logo.src} alt={logo.alt} />
							))}
						</div>
					</Marquee>
				</FadeInUp>

				<FadeInUp delay={0.6}>
					<Marquee speed={55} direction="left" gradient={false} autoFill>
						<div className="flex">
							{row3.map((logo, index) => (
								<LogoPill key={`row3-${index}`} src={logo.src} alt={logo.alt} />
							))}
						</div>
					</Marquee>
				</FadeInUp>

				<FadeInUp delay={0.7}>
					<Marquee speed={50} direction="right" gradient={false} autoFill>
						<div className="flex">
							{row4.map((logo, index) => (
								<LogoPill key={`row4-${index}`} src={logo.src} alt={logo.alt} />
							))}
						</div>
					</Marquee>
				</FadeInUp>
			</div>

			<p className="text-VariantGray mt-6 border-t border-[#202026] pt-4 w-full text-center">
				Add one script and start engaging visitors immediately.
			</p>
		</section>
	);
};

export default TechLogoMarquee;
