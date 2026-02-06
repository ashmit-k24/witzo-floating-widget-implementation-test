"use client";
import { IMAGE_URLS } from "@/constants/images.constants";
import Image from "next/image";

import Lottie from "react-lottie-player";
import FooterLogo from "../../../public/assets/json/Footer-logo.json";
import { Button } from "@/components/ui/button";
import Link from "next/link";
import ShinyText from "@/components/ShinyText";

const COMPANY_LINKS = [
	{ label: "About us", href: "/about-us" },
	{ label: "Blog", href: "/blog" },
];
const PRODUCT_LINKS = [
	{ label: "AI Voice Agent", href: "/ai-voice-agent" },
	{ label: "AI Chat Agent", href: "/ai-chat-agent" },
];
const SOCIAL_LINKS = [
	{
		label: "Instagram",
		href: "https://www.instagram.com/witzo.ai",
		icon: "/assets/Instagram.png",
		alt: "Instagram",
	},
	{
		label: "LinkedIn",
		href: "https://www.linkedin.com/company/witzo-ai/",
		icon: "/assets/LinkedIn.png",
		alt: "LinkedIn",
	},
];
const LEGAL_LINKS = [
	{ label: "Privacy Policy", href: "/privacy-policy" },
	{ label: "Terms Of Use", href: "/terms-and-conditions" },
];

export default function Footer() {
	return (
		<footer
			className="sec-padding bg-cover bg-center bg-[url('/assets/footer/footer-bg.webp')] md:bg-[url('/assets/footer/footer-bg.webp')] relative h-full z-0 pb-16 md:!pb-0"
			data-nav-theme="dark"
		>
			<div className="container">
				<div className="text-white mx-auto w-full">
					<h2 className="section-title-h2 text-center mt-4 mb-3">
						<ShinyText
							text="Best AI software development company, WITZO"
							direction="right"
							speed={2.2}
							spread={120}
							yoyo={false}
							pauseOnHover={false}
							color="#ffffff" // base text color (white)
							shineColor="#8F8F8F" // shimmer glow
							className="shiny-inline"
						/>
					</h2>
					<p className="text-gray-300 text-sm sm:text-base leading-relaxed text-center max-w-2xl mx-auto mb-10">
						See how our AI agents cut costs, automate tasks, and increase your business efficiency.
					</p>

					<div className="flex justify-center items-center gap-3 cursor-pointer select-none">
						<Button className="mt-2 bg-white hover:bg-white/90 text-black">
							<Link href="/contact-us">Train your Agent</Link>
						</Button>
					</div>

					<div className="relative w-full mt-10 lg:mt-20 xl:mt-30">
						<Image
							src={IMAGE_URLS.FOOTER_BG}
							alt="WITZO background"
							height={500}
							width={2000}
							className="absolute w-fit h-fit object-cover hidden md:block
							  pointer-events-none select-none top-[5%] opacity-20 left-1/2 transform -translate-x-1/2 md:-translate-y-1/2"
						/>

						<div className="relative z-10 flex flex-col md:flex-row justify-between gap-5 lg:gap-12">
							<div className="max-w-sm">
								<div className="flex items-center mb-4">
									<Lottie
										loop
										animationData={FooterLogo}
										play
										className="
											w-[200px] md:w-[268px]
											object-contain
										"
									/>
								</div>
								<p className="text-sm leading-relaxed text-gray-300 mb-8 max-w-[320px]">
									Witzo - AI agent development company builds custom multi-agent systems &amp; AI chatbots for sales,
									marketing, lead generation, bookings, and content creation.
								</p>
							</div>

							<div className="flex flex-row gap-4 flex-wrap justify-between sm:gap-10 md:gap-7 lg:gap-20 ">
								<div>
									<h3 className="mb-4 text-lg md:text-xl font-nunito font-normal text-white">Company</h3>
									<ul className="space-y-2">
										{COMPANY_LINKS.map((link) => (
											<li key={link.label}>
												<a
													className="text-white/60 hover:text-white transition text-sm md:text-base cursor-pointer"
													href={link.href}
												>
													{link.label}
												</a>
											</li>
										))}
									</ul>
								</div>
								<div>
									<h3 className="mb-4 text-lg md:text-xl  font-nunito font-normal text-white">Products</h3>
									<ul className="space-y-2">
										{PRODUCT_LINKS.map((link) => (
											<li key={link.label}>
												<a
													className="text-white/60 hover:text-white transition text-sm md:text-base  cursor-pointer"
													href={link.href}
												>
													{link.label}
												</a>
											</li>
										))}
									</ul>
								</div>
								<div>
									<h3 className="mb-4 text-lg md:text-xl  font-nunito font-normal text-white">Social Links</h3>
									<ul className="space-y-2">
										{SOCIAL_LINKS.map((link) => (
											<li
												key={link.label}
												className="flex items-center gap-2 text-white/80 hover:text-white text-sm md:text-base  transition cursor-pointer"
											>
												<a
													href={link.href}
													target="_blank"
													rel="noopener noreferrer"
													className="flex items-center gap-2"
												>
													<Image
														src={link.icon}
														width={20}
														height={20}
														alt={link.alt}
														className="w-4 md:w-5 h-4 md:h-5"
													/>
													<span>{link.label}</span>
												</a>
											</li>
										))}
									</ul>
								</div>
							</div>
							<Image
								src={IMAGE_URLS.FOOTER_BG}
								alt="WITZO background"
								height={500}
								width={2000}
								className="w-fit h-fit object-center object-contain block md:hidden
									pointer-events-none select-none opacity-20"
							/>
						</div>
					</div>

					<hr className="border-gray-700" />
				</div>

				<div className="text-base py-7 w-full flex flex-col sm:flex-row justify-between items-center gap-3 sm:gap-0">
					<span className="text-white">&copy; WITZO {new Date().getFullYear()}</span>
					<div className="flex gap-6 text-base">
						{LEGAL_LINKS.map((link) => (
							<a key={link.label} href={link.href} className="text-white font-normal hover:text-white transition">
								{link.label}
							</a>
						))}
					</div>
				</div>
			</div>

			<div className="absolute top-0 left-0 w-full h-full bg-black opacity-30 z-[-1]"></div>
		</footer>
	);
}
