import React from "react";
import Image from "next/image";
import { Button } from "@/components/ui/button";
import { IMAGE_URLS } from "@/constants/images.constants";
import { Plus } from "lucide-react";

const InjectToAnyPlatform = () => {
	const integrations = [
		{ name: "Blogger", icon: IMAGE_URLS.BLOGGER_LOGO, size: 30 },
		{ name: "WooCommerce", icon: IMAGE_URLS.WOOCOMMERCE_LOGO, size: 32 },
		{ name: "Wix", icon: IMAGE_URLS.WIX_LOGO, size: 30 },
		{ name: "Shopify", icon: IMAGE_URLS.SHOPIFY_LOGO, size: 44, isCenter: true },
		{ name: "WordPress", icon: IMAGE_URLS.WORDPRESS_LOGO, size: 30 },
		{ name: "Angular", icon: IMAGE_URLS.SMART_FOLLOW_UPS, size: 28 },
		{ name: "NextJS", icon: IMAGE_URLS.NEXT_JS_LOGO, size: 28 },
		{ name: "Code", icon: null, size: 24, isCode: true },
	];

	const mainGradientText = "linear-gradient(90deg, #A11CC3 0%, #C72992 44.67%, #F56260 100%)";
	const outsideGradient = "radial-gradient(ellipse at 50% 0%, #A11CC3 0%, #F56260 40%, #F8AD9A 80%)";

	return (
		<section className="InjectToAnyPlatform relative py-20 lg:py-32 overflow-hidden bg-white">
			{/* 1. OUTSIDE GRADIENT (COLOR SHOULD ONLY BE OUTSIDE) */}
			<div
				className="absolute top-[80px] left-1/2 -translate-x-1/2 w-11/12 aspect-square rounded-t-full z-0 opacity-40 blur-[100px] pointer-events-none"
				style={{ background: outsideGradient }}
			/>

			{/* 2. THE WHITE SHIELD / SPHERE (INSIDE IS PURE WHITE) */}
			<div className="absolute top-[100px] left-1/2 -translate-x-1/2 w-11/12 aspect-square rounded-t-full bg-white z-10 border border-gray-100 shadow-[0_-20px_80px_rgba(0,0,0,0.03)] pointer-events-none overflow-hidden">
				{/* Optional subtle inner glow for depth */}
				<div className="absolute inset-0 bg-[radial-gradient(circle_at_top,rgba(161,28,195,0.01)_0%,transparent_50%)]" />
			</div>

			{/* 3. THE GRADIENT ARC BORDER ON TOP OF THE SPHERE */}
			<div className="absolute top-[100px] left-1/2 -translate-x-1/2 w-11/12 aspect-square rounded-t-full z-20 pointer-events-none">
				<div
					className="absolute inset-0 rounded-full border-[3px] border-transparent"
					style={{
						backgroundImage: `linear-gradient(white, white), linear-gradient(to right, #A11CC3, #F56260, #F8AD9A)`,
						backgroundOrigin: "border-box",
						backgroundClip: "content-box, border-box",
						maskImage: "linear-gradient(to bottom, black 0%, black 25%, transparent 50%)",
						WebkitMaskImage: "linear-gradient(to bottom, black 0%, black 25%, transparent 50%)",
					}}
				/>
			</div>

			<div className=" relative z-30 px-4 mx-auto text-center">
				<div className="w-10/12 mx-auto mb-16 relative top-[100px]">
					<h2 className="text-[32px] md:text-[48px] lg:text-[54px] font-medium text-[#0D0D10] leading-[1.1] mb-6">
						Inject Our AI Agent into
						<span
							className="block mt-2"
							style={{
								background: mainGradientText,
								WebkitBackgroundClip: "text",
								backgroundClip: "text",
								WebkitTextFillColor: "transparent",
								color: "transparent",
							}}
						>
							Any Software
						</span>
					</h2>
					<p className="text-[#6B6B78] inline-block text-base md:text-lg max-w-xl mx-auto font-medium">
						Deploy an AI-powered chatbot on your website in minutes.
					</p>

					<div className="podium-section relative mt-10 lg:mt-20 h-[220px] flex items-end justify-center">
						{/* 1. THE PEDESTAL BODY (Simplified fading background) */}
						<div className="absolute bottom-[-10px] left-1/2 -translate-x-1/2 w-[90%] max-w-[650px] h-[120px] z-0 pointer-events-none opacity-40">
							<div className="absolute inset-0 bg-gradient-to-b from-[#F4464B]/10 to-transparent blur-3xl opacity-60 rounded-t-[100%]" />
						</div>

						{/* 2. THE DISTINCT OVAL LINE (SHELF) */}
						<div className="absolute bottom-12 left-1/2 -translate-x-1/2 w-[90%] max-w-[580px] h-[70px] z-10 pointer-events-none">
							{/* Inner border line that is clearly oval shaped */}
							<div className="absolute inset-0 rounded-[100%] border-[2px] border-[#F4464B]/30" />
							{/* Subtle top glow */}
							<div className="absolute inset-x-0 top-0 h-[2px] bg-gradient-to-r from-[#A11CC3]/0 via-[#F4464B]/60 to-[#F8AD9A]/0" />
						</div>

						{/* 3. THE ARCHED ICONS (Static, No Hovers) */}
						<div className="flex items-end justify-center -space-x-1 md:-space-x-3 pb-24 relative z-20">
							{[
								{ name: "Flutter", icon: IMAGE_URLS.INTEGRATE_FLUTTER, size: 28 },
								{ name: "Blogger", icon: IMAGE_URLS.INTEGRATE_BLOGGER, size: 30 },
								{ name: "WooCommerce", icon: IMAGE_URLS.INTEGRATE_WOOCOMMERCE, size: 32 },
								{ name: "Wix", icon: IMAGE_URLS.INTEGRATE_WIX, size: 30 },
								{ name: "Shopify", icon: IMAGE_URLS.INTEGRATE_SHOPIFY, size: 32, isCenter: true },
								{ name: "WordPress", icon: IMAGE_URLS.INTEGRATE_WORDPRESS, size: 32 },
								{ name: "GoDaddy", icon: IMAGE_URLS.INTEGRATE_GODADDY, size: 30 },
								{ name: "GoogleSite", icon: IMAGE_URLS.INTEGRATE_GOOGLE_DOCS, size: 30 },
								{ name: "Code", icon: IMAGE_URLS.INTEGRATE_CUSTOM_HTML, size: 24, isCode: true },
							].map((item, idx, arr) => {
								const centerIdx = Math.floor(arr.length / 2);
								const distanceFromCenter = Math.abs(idx - centerIdx);
								const yOffset = -Math.max(0, (centerIdx - distanceFromCenter) * 8);
								const scale = item.isCenter ? 1.2 : 1;

								return (
									<div key={idx} className="relative">
										{/* Static shadow on shelf */}
										<div
											className="absolute bottom-[-10px] left-1/2 -translate-x-1/2 w-8 h-2 bg-black/5 blur-sm opacity-60"
											style={{ transform: `translateX(-50%) translateY(${-yOffset - 15}px)` }}
										/>

										<div
											className={`relative z-10 flex items-center justify-center bg-white rounded-full shadow-[0px_8px_32px_rgba(0,0,0,0.06)] border border-gray-100 w-11 h-11 md:w-16 md:h-16`}
											style={{
												transform: `translateY(${yOffset}px) scale(${scale})`,
											}}
										>
											{item.isCode ? (
												<span className="text-gray-500 font-bold text-lg md:text-xl">{"</>"}</span>
											) : (
												<div className="relative w-12/12 h-12/12 flex items-center justify-center">
													<Image src={item.icon || ""} alt={item.name} fill className="object-contain " />
												</div>
											)}
										</div>
									</div>
								);
							})}
						</div>
					</div>

					<div className="bottom-section relative z-40 mt-10">
						<p
							className="font-bold text-lg md:text-xl mb-4 tracking-tight"
							style={{
								background: mainGradientText,
								WebkitBackgroundClip: "text",
								backgroundClip: "text",
								WebkitTextFillColor: "transparent",
								color: "transparent",
							}}
						>
							and 120+ tools to integrate
						</p>
						<p className="text-[#8E8E9A] text-sm md:text-base mb-12 max-w-md mx-auto">
							Add one script and start engaging visitors immediately.
						</p>

						<Button>
							Create account now
							<Plus size={22} />
						</Button>
					</div>
				</div>
			</div>
		</section>
	);
};

export default InjectToAnyPlatform;
