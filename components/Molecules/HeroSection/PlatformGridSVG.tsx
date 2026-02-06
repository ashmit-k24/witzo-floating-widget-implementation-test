"use client";

import Image from "next/image";

type Platform = "shopify" | "wordpress" | "wix" | "woocommerce" | "nextjs" | "webflow" | "witzo" | "android";

type GridItem = {
	id: number;
	platform?: Platform;
	img?: string;
	bg?: string;
	border?: string;
	imgClass?: string;
};

const GRID_ITEMS: GridItem[] = [
	{ id: 1 }, // EMPTY SLOT (intentional)

	{
		id: 2,
		platform: "shopify",
		img: "/assets/platform-grid/shopify-icon.png",
		bg: "bg-[#20121C]/80",
		border: "outline-white/20",
		imgClass: "opacity-60 grayscale",
	},
	{
		id: 3,
		platform: "wordpress",
		img: "/assets/platform-grid/wordpress-icon.png",
		bg: "bg-[#1E0723]/40",
		border: "outline-white/5",
		imgClass: "opacity-60 grayscale",
	},
	{
		id: 4,
		platform: "wix",
		img: "/assets/platform-grid/wix.png",
		bg: "bg-[#190912]/40",
		border: "outline-transparent",
		imgClass: "opacity-20 grayscale",
	},

	{
		id: 5,
		platform: "witzo", // CENTER
		img: "/assets/platform-grid/witzo-logo.png",
		bg: "bg-[#2C0D2C]/50",
		border: "outline-white",
		imgClass: "opacity-100 grayscale-0",
	},

	{
		id: 6,
		platform: "woocommerce",
		img: "/assets/platform-grid/woo.png",
		bg: "bg-[#2B0E27]/40",
		border: "outline-white/10",
		imgClass: "opacity-60 grayscale",
	},
	{
		id: 7,
		platform: "nextjs",
		img: "/assets/platform-grid/Nextjslogo.png",
		bg: "bg-[#150B12]/90",
		border: "outline-white/5",
		imgClass: "opacity-40 grayscale",
	},
	{
		id: 8,
		platform: "webflow",
		img: "/assets/platform-grid/webflow.png",
		bg: "bg-[#20121C]/80",
		border: "outline-white/20",
		imgClass: "opacity-60 grayscale",
	},
	{
		id: 9,
		platform: "android",
		img: "/assets/platform-grid/android.png",
		bg: "bg-[#280A21]/20",
		border: "outline-white/5",
		imgClass: "opacity-60 grayscale",
	},
];

const PlatformGrid = ({ activePlatform }: { activePlatform: string | null }) => {
	return (
		<section className="PlatformGrid flex justify-center items-center relative" data-nav-theme="dark">
			{/* Ambient Glow */}
			<div className="absolute -bottom-10 -right-20 opacity-60 rotate-135 w-[240px] h-[100px] bg-[linear-gradient(340.09deg,_#F9DAC3_2.55%,_#FE4D3A_24.89%,_#BD23A1_46.81%,_#7908FB_71.26%,_#471791_90.23%)] blur-[110px]" />

			{/* Grid */}
			<div className="grid grid-cols-3 gap-2.5 rotate-45">
				{GRID_ITEMS.map((item) => {
					const isActive = item.platform === activePlatform;

					return (
						<div
							key={item.id}
							className={`
                group
                w-[70px] h-[70px] sm:w-[100px] sm:h-[100px]
                rounded-2xl
                ${item.bg ?? ""}

                ${item.bg ? "outline-[2px] outline-dashed" : ""}
                ${item.border ?? ""}
                outline-offset-[-2.5px]

                flex items-center justify-center
                transition-all duration-300

                hover:outline-white
                hover:bg-transparent
                hover:scale-105

                ${isActive ? "scale-105 !outline-white bg-transparent shadow-[0_0_24px_rgba(255,255,255,0.18)]" : ""}
              `}
						>
							<div className="-rotate-45 w-full h-full flex items-center justify-center">
								{item.img && (
									<Image
										src={item.img}
										alt={item.platform ?? "platform"}
										width={42}
										height={42}
										className={`
                      object-contain transition-all duration-300
                      ${item.imgClass ?? ""}

                      ${item.id !== 5 ? "group-hover:opacity-100 group-hover:grayscale-0" : ""}

                      ${isActive && item.id !== 5 ? "opacity-100 grayscale-0 scale-110" : ""}
                    `}
									/>
								)}
							</div>
						</div>
					);
				})}
			</div>
		</section>
	);
};

export default PlatformGrid;
