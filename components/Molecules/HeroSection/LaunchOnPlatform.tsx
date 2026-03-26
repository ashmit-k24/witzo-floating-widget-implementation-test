"use client";

import React from "react";
import { Button } from "@/components/ui/button";
import TextType from "@/components/TextType";
import PlatformGrid from "./PlatformGridSVG";

const PLATFORM_WORDS = ["Shopify", "WordPress", "Wix", "WooCommerce", "Next.js", "Webflow", "Android"];

const normalizePlatform = (text: string) => text.toLowerCase().replace(".", "").replace(" ", "");

const LaunchOnPlatform = () => {
	const [activePlatform, setActivePlatform] = React.useState<string | null>(null);
	const indexRef = React.useRef(0);

	return (
		<section data-nav-theme="dark" className="LaunchOnPlatform bg-[#07030A] sec-padding overflow-hidden">
			<div className="container">
				<div className="flex flex-col lg:flex-row items-center pb-10 md:py-10 gap-12">
					{/* LEFT */}
					<div className="w-full lg:w-6/12">
						<h2 className="section-title-h2 text-white">
							Launch
							<br />
							on{" "}
							<span
								className="
                  bg-[linear-gradient(273.17deg,_#F9DAC3_-5.01%,_#FE4D3A_28.06%,_#BD23A1_60.52%,_#7908FB_96.72%,_#471791_124.8%)]
                  bg-clip-text text-transparent
                "
							>
								<TextType
									text={PLATFORM_WORDS}
									typingSpeed={150}
									deletingSpeed={50}
									pauseDuration={1500}
									showCursor
									hideCursorWhileTyping={false}
									cursorCharacter="|"
									cursorBlinkDuration={0.3}
									loop
									onSentenceComplete={() => {
										// move index forward EARLY
										indexRef.current = (indexRef.current + 1) % PLATFORM_WORDS.length;

										const nextWord = PLATFORM_WORDS[indexRef.current];
										setActivePlatform(normalizePlatform(nextWord));
									}}
								/>
							</span>
						</h2>

						<p className="pt-4 text-white/90 max-w-[520px]">
							Connect with your customers faster and more effectively by deploying an AI-powered chat agent on your
							website. Our solution works seamlessly with any website builder or platform.
						</p>

						<Button variant="outline" className="text-white mt-6">
							Deploy Now
						</Button>
					</div>

					{/* RIGHT */}
					<div className="w-full lg:w-6/12 flex justify-center items-center p-2 md:p-0">
						<PlatformGrid activePlatform={activePlatform} />
					</div>
				</div>
			</div>
		</section>
	);
};

export default LaunchOnPlatform;
