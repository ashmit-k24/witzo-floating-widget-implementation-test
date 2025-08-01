import BusinessCall from "@/components/Molecules/BusinessCall/BusinessCall";
import StartYourJourney from "@/components/Molecules/BusinessCall/StartYourJourney";
import Faq from "@/components/Molecules/Faq/Faq";
import OmnichannelAI from "@/components/Molecules/OmnichannelAI/OmnichannelAI";
import OurProcedure from "@/components/Molecules/OurProcedure/OurProcedure";
import OurProcess from "@/components/Molecules/OurProcess/OurProcess";
import StrugglingWithSlowSupport from "@/components/Molecules/StrugglingWithSlowSupport/StrugglingWithSlowSupport";
import VoiceAgentBannerSection from "@/components/Molecules/VoiceAgent/VoiceAgentBannerSection";
import WhyChoose from "@/components/Molecules/WhyChoose/WhyChoose";
import { EcommerceBannerData } from "@/data/content/AgentEcommerce/EcommerceBannerData";
import { EcommerceFaqs } from "@/data/content/AgentEcommerce/Faqs";
import { EcommerceOmniChannelcards } from "@/data/content/AgentEcommerce/Omnichannel";
import { EcommerceProcedureSteps } from "@/data/content/AgentEcommerce/OurProcedure";
import { OurProcessContent } from "@/data/content/AgentEcommerce/OurProcess";
import { StrugglingWithSlowSupportContent } from "@/data/content/AgentEcommerce/StrugglingWithSlowSupport";
import { WhyChooseProps } from "@/data/content/AgentEcommerce/WhyChoose";
import React from "react";

export default function AiAgentEcommerce() {
	return (
		<>
			<div className="relative bg-black">
				<VoiceAgentBannerSection data={EcommerceBannerData} />
				<StartYourJourney />
				<StrugglingWithSlowSupport data={StrugglingWithSlowSupportContent} />
			</div>
			<div className="sec-padding pb-0">
				<WhyChoose data={WhyChooseProps} />
			</div>

			<div className="overflow-hidden">
				<OurProcess data={OurProcessContent} />
				<OmnichannelAI data={EcommerceOmniChannelcards} />
			</div>
			<OurProcedure data={EcommerceProcedureSteps} />
			<Faq data={EcommerceFaqs} />
		</>
	);
}
