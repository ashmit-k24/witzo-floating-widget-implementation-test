import BuiltToPerform from "@/components/Molecules/BuiltToPerform/BuiltToPerform";
import Faq from "@/components/Molecules/Faq/Faq";
import FeatureSet from "@/components/Molecules/FeatureSet/FeatureSet";
import Industry from "@/components/Molecules/Industry/Industry";
import OmnichannelAI from "@/components/Molecules/OmnichannelAI/OmnichannelAI";
import OurProcedure from "@/components/Molecules/OurProcedure/OurProcedure";
import OurProcess from "@/components/Molecules/OurProcess/OurProcess";
import StrugglingWithSlowSupport from "@/components/Molecules/StrugglingWithSlowSupport/StrugglingWithSlowSupport";
import VoiceAgentBannerSection from "@/components/Molecules/VoiceAgent/VoiceAgentBannerSection";
import WhyChoose from "@/components/Molecules/WhyChoose/WhyChoose";
import { BuiltToPerformContent } from "@/data/content/AiChatAgent/BuiltToPerform";
import { VoiceAgentFaqs } from "@/data/content/AiChatAgent/Faqs";
import { featuresData } from "@/data/content/AiChatAgent/FeatureSet";
import { IndustryProps } from "@/data/content/AiChatAgent/Industry";
import { OmniChannelcards } from "@/data/content/AiChatAgent/Omnichannel";
import { procedureSteps } from "@/data/content/AiChatAgent/OurProcedure";
import { OurProcessContent } from "@/data/content/AiChatAgent/OurProcess";
import { StrugglingWithSlowSupportContent } from "@/data/content/AiChatAgent/StrugglingWithSlowSupport";
import { VoiceAgentBannerSectionContent } from "@/data/content/AiChatAgent/VoiceAgentBannerSection";
import { WhyChooseProps } from "@/data/content/AiChatAgent/WhyChoose";
import React from "react";

const AiChatAgentPage = () => {
	return (
		<>
			<div className="relative bg-black">
				<VoiceAgentBannerSection data={VoiceAgentBannerSectionContent} />
				<StrugglingWithSlowSupport data={StrugglingWithSlowSupportContent} />
			</div>
			<BuiltToPerform data={BuiltToPerformContent} />
			<div className="overflow-hidden">
				<OurProcess data={OurProcessContent} />
				<OmnichannelAI data={OmniChannelcards} />
			</div>

			<FeatureSet data={featuresData} />

			<OurProcedure data={procedureSteps} />
			<Industry data={IndustryProps} />
			<WhyChoose data={WhyChooseProps} />

			<Faq data={VoiceAgentFaqs} />
		</>
	);
};

export default AiChatAgentPage;
