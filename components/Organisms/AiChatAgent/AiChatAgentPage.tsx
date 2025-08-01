import BuiltToPerform from "@/components/Molecules/BuiltToPerform/BuiltToPerform";
import Faq from "@/components/Molecules/Faq/Faq";
import FeatureSet from "@/components/Molecules/FeatureSet/FeatureSet";
import Industry from "@/components/Molecules/Industry/Industry";
import KeyBenefit from "@/components/Molecules/KeyBenifit/KeyBenifit";
import OmnichannelAI from "@/components/Molecules/OmnichannelAI/OmnichannelAI";
import OurProcedure from "@/components/Molecules/OurProcedure/OurProcedure";
import OurProcess from "@/components/Molecules/OurProcess/OurProcess";
import StrugglingWithSlowSupport from "@/components/Molecules/StrugglingWithSlowSupport/StrugglingWithSlowSupport";
import VoiceAgentBannerSection from "@/components/Molecules/VoiceAgent/VoiceAgentBannerSection";
import WhyChoose from "@/components/Molecules/WhyChoose/WhyChoose";
import YourNeed from "@/components/Molecules/YourNeeds/YourNeed";
import { BuiltToPerformContent } from "@/data/content/AiChatAgent/BuiltToPerform";
import { VoiceAgentFaqs } from "@/data/content/AiChatAgent/Faqs";
import { featuresData } from "@/data/content/AiChatAgent/FeatureSet";
import { IndustryProps } from "@/data/content/AiChatAgent/Industry";
import { OmniChannelcards } from "@/data/content/AiChatAgent/Omnichannel";
import { procedureSteps } from "@/data/content/AiChatAgent/OurProcedure";
import { OurProcessContent } from "@/data/content/AiChatAgent/OurProcess";
import { ServiceOffer } from "@/data/content/AiChatAgent/ServicesWeOffer";
import { StrugglingWithSlowSupportContent } from "@/data/content/AiChatAgent/StrugglingWithSlowSupport";
import { VoiceAgentBannerSectionContent } from "@/data/content/AiChatAgent/VoiceAgentBannerSection";
import { WhyChooseProps } from "@/data/content/AiChatAgent/WhyChoose";
import { YourNeedContent } from "@/data/content/AiChatAgent/YourNeed";
import { KeyBenefits } from "@/data/content/VoiceAgent/KeyBenifit";
import React from "react";

const AiChatAgentPage = () => {
	return (
		<>
			<div className="relative bg-black">
				<VoiceAgentBannerSection data={VoiceAgentBannerSectionContent} />
				<div className="-mt-30">
					<StrugglingWithSlowSupport data={StrugglingWithSlowSupportContent} />
				</div>
			</div>
			<BuiltToPerform data={BuiltToPerformContent} />
			<div className="-mt-24">
				<KeyBenefit data={{ heading: ServiceOffer.heading, features: ServiceOffer.KeyBenefitsContent }} />
			</div>
			<div className="overflow-hidden">
				<OmnichannelAI data={OmniChannelcards} />
			</div>
			{/* <div className="overflow-hidden">
				<div className="-mt-10">
					<OurProcess data={OurProcessContent} />
				</div>
			</div> */}
			<YourNeed data={YourNeedContent} />

			<Industry data={IndustryProps} />
			<FeatureSet data={featuresData} />
			{/* <OurProcedure data={procedureSteps} />	 */}
			<div className="sec-padding !pb-0">
				<WhyChoose data={WhyChooseProps} />
			</div>

			<Faq data={VoiceAgentFaqs} />
		</>
	);
};

export default AiChatAgentPage;
