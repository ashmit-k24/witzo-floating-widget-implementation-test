import Image from "next/image";
import React from "react";

const StrugglingWithSlowSupport = () => {
	const supportSectionData = {
		heading: "Struggling With \nSlow Support, Missed Leads, and High Costs?",
		button: {
			label: "Our AI Chat Agents Fix's",
		},
		cards: [
			{
				icon: "/assets/icons/StrugglingWithSlowSupport/Delayed Replies.svg",
				title: "Delayed Replies",
				description: "Respond in <1 second—always on, even after hours.",
			},
			{
				icon: "/assets/icons/StrugglingWithSlowSupport/Repetitive Tickets.svg",
				title: "Repetitive Tickets",
				description: "Handle 60–70% of Tier 0/Tier 1 queries automatically.",
			},
			{
				icon: "/assets/icons/StrugglingWithSlowSupport/Missed Leads at Night.svg",
				title: "Missed Leads at Night",
				description: "AI runs 24/7—capture leads while your team sleeps.",
			},
			{
				icon: "/assets/icons/StrugglingWithSlowSupport/Missed Leads at Night.svg",
				title: "High Support Costs",
				description: "Use triggers to re-engage drop-offs and boost chat time.",
			},
			{
				icon: "/assets/icons/StrugglingWithSlowSupport/No Chat Insights.svg",
				title: "No Chat Insights",
				description: "Built-in analytics show what’s working—and what’s not.",
			},
			{
				icon: "/assets/icons/StrugglingWithSlowSupport/Language Barriers.svg",
				title: "Language Barriers",
				description: "Speak to users in 100+ languages—automatically.",
			},
			{
				icon: "/assets/icons/StrugglingWithSlowSupport/No Tool Integration.svg",
				title: "No Tool Integration",
				description: "Works with HubSpot, Zendesk, Salesforce, and more.",
			},
			{
				icon: "/assets/icons/StrugglingWithSlowSupport/Unscalable Teams.svg",
				title: "Unscalable Teams",
				description: "Our bots handle 10K+ chats/month without breaking a sweat.",
			},
			{
				icon: "/assets/icons/StrugglingWithSlowSupport/Low Engagement.svg",
				title: "Low Engagement",
				description: "Use triggers to re-engage drop-offs and boost chat time.",
			},
		],
	};
	const { heading, button, cards } = supportSectionData;
	return (
		<section
			className="StrugglingWithSlowSupport sec-padding !pt-0 relative z-10 bg-black
            before:content-[''] before:absolute before:w-full before:-top-[70%] before:h-[170%]
            before:bg-[url('/assets/VoiceAgent/bg-element.webp')] before:bg-no-repeat before:bg-top before:bg-cover before:z-[-10]"
			style={
				{
					// Just in case you want to dynamically use bg image
					// backgroundImage: `url(${backgroundImage})`,
				}
			}
		>
			<div className="container">
				<div className="top-section max-w-[1073px] mx-auto">
					<h2 className="section-title-h2 text-white text-center mb-[30px] whitespace-pre-line">{heading}</h2>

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
				</div>

				<div className="flex overflow-x-scroll sm:overflow-x-visible pb-10 sm:grid grid-cols-1  md:grid-cols-2 lg:grid-cols-3 gap-x-[24px] sm:gap-x-[60px] md:gap-x-[80px] lg:gap-x-[120px] gap-y-[60px] pt-15 xl:w-11/12 mx-auto place-items-center">
					{cards.map((item, index) => (
						<div key={index} className="card px-6 sm:px-0 text-white w-full min-w-[320px] sm:max-w-[270px]">
							<Image src={item.icon} width={60} height={60} alt={item.title} />
							<h3 className="font-semibold text-[24px] mt-4">{item.title}</h3>
							<p className="font-[300] text-white/90 text-[16px] leading-[20px] mt-4">{item.description}</p>
						</div>
					))}
				</div>
			</div>
		</section>
	);
};

export default StrugglingWithSlowSupport;
