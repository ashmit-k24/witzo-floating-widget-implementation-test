import Image from "next/image";
import React from "react";

interface Button {
	/** Label for the call‑to‑action button. If absent, the button won’t render. */
	label?: string;
}

interface Card {
	/** URL or path to the icon image for the card */
	icon: string;
	/** Title text for the card */
	title: string;
	/** Description text for the card */
	description: string;
}

/**
 * Props data for the StrugglingWithSlowSupport component
 */
export interface StrugglingWithSlowSupportData {
	/** Main heading text shown at the top of the section */
	heading: string;
	/** Button configuration */
	button: Button;
	/** Array of informational cards to display */
	cards: Card[];
}

interface StrugglingWithSlowSupportProps {
	/** Data object driving content and images */
	data: StrugglingWithSlowSupportData;
}

const StrugglingWithSlowSupport: React.FC<StrugglingWithSlowSupportProps> = ({ data }) => {
	const { heading, button, cards } = data;
	return (
		<section
			className="StrugglingWithSlowSupport sec-padding relative z-10 bg-black
            before:content-[''] before:absolute before:w-full before:-top-[70%] before:h-[170%]
            before:bg-[url('/assets/VoiceAgent/bg-element.webp')] before:bg-no-repeat before:bg-top before:bg-cover before:z-[-10]"
		>
			<div className="container">
				<div className="top-section max-w-[1073px] mx-auto">
					<h2 className="section-title-h2 text-white text-center mb-[30px] whitespace-pre-line">{heading}</h2>

					{button.label && (
						<div className="flex items-center justify-center max-w-[893px] mx-auto mb-15">
							<div className="flex-1 flex items-center">
								<div className="w-full h-px bg-gradient-to-r from-transparent via-white to-white"></div>
								<div className="w-2 h-2 bg-white rounded-full flex-shrink-0"></div>
							</div>

							<div className="mx-[16px]">
								<div className="p-[1px] rounded-full bg-gradient-to-r from-[#F9DAC3] via-[#FE4D3A] to-[#7908FB] hover:shadow-lg transition-all duration-300">
									<button className="bg-black text-white px-[32px] py-[12.5px] rounded-full font-normal text-sm md:text-base hover:bg-gradient-to-r from-[#F9DAC3] via-[#FE4D3A] to-[#7908FB] transition-all duration-300 ease-in-out transform hover:scale-105 focus:outline-none w-full">
										{button.label}
									</button>
								</div>
							</div>

							<div className="flex-1 flex items-center">
								<div className="w-2 h-2 bg-white rounded-full flex-shrink-0"></div>
								<div className="w-full h-px bg-gradient-to-l from-transparent via-white to-white"></div>
							</div>
						</div>
					)}
				</div>

				<div className="flex overflow-x-scroll sm:overflow-x-visible pb-10 sm:grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-x-[24px] sm:gap-x-[60px] md:gap-x-[80px] lg:gap-x-[100px] gap-y-[60px] pt-15 xl:w-11/12 mx-auto place-items-center">
					{cards.map((item, index) => (
						<div key={index} className="card px-6 sm:px-0 text-white w-full min-w-[340px] sm:max-w-[270px]">
							<Image src={item.icon} width={60} height={60} alt={item.title} />
							<h3 className="font-semibold text-[20px] lg:text-[24px] leading-[1.3] mt-4">{item.title}</h3>
							<p className="font-[300] text-white/90 text-[16px] leading-[20px] mt-4">{item.description}</p>
						</div>
					))}
				</div>
			</div>
		</section>
	);
};

export default StrugglingWithSlowSupport;
