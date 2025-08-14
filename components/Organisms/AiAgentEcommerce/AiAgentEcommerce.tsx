import StartYourJourney from "@/components/Molecules/BusinessCall/StartYourJourney";
import Faq from "@/components/Molecules/Faq/Faq";
import OmnichannelAI from "@/components/Molecules/OmnichannelAI/OmnichannelAI";
import OurProcess from "@/components/Molecules/OurProcess/OurProcess";
import StrugglingWithSlowSupport from "@/components/Molecules/StrugglingWithSlowSupport/StrugglingWithSlowSupport";
import VoiceAgentBannerSection from "@/components/Molecules/VoiceAgent/VoiceAgentBannerSection";
import WhyChoose from "@/components/Molecules/WhyChoose/WhyChoose";
import YourNeed from "@/components/Molecules/YourNeeds/YourNeed";
import { EcommerceBannerData } from "@/data/content/AgentEcommerce/EcommerceBannerData";
import { EcommerceFaqs } from "@/data/content/AgentEcommerce/Faqs";
import { EcommerceOmniChannelcards } from "@/data/content/AgentEcommerce/Omnichannel";
import { OurProcessContent } from "@/data/content/AgentEcommerce/OurProcess";
import { StrugglingWithSlowSupportContent } from "@/data/content/AgentEcommerce/StrugglingWithSlowSupport";
import { WhyChooseProps } from "@/data/content/AgentEcommerce/WhyChoose";
import { YourNeedContent } from "@/data/content/AgentEcommerce/YourNeed";
import React from "react";

export default function AiAgentEcommerce() {
	return (
		<>
			<div className="relative bg-black">
				<VoiceAgentBannerSection data={EcommerceBannerData} />
				<StartYourJourney />
				<div className="-mt-20">
					<StrugglingWithSlowSupport data={StrugglingWithSlowSupportContent} />
				</div>
			</div>
			<div className="sec-padding pb-0">
				<WhyChoose data={WhyChooseProps} customPadding={"!pb-0"} />
			</div>

			<div className="overflow-hidden mt-10 md:-mt-20">
				<OurProcess data={OurProcessContent} />
				<OmnichannelAI data={EcommerceOmniChannelcards} />
			</div>

			<YourNeed data={YourNeedContent} />

			<Faq data={EcommerceFaqs} customPadding={""} />
		</>
	);
}
