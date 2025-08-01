import BuiltToPerform from "@/components/Molecules/BuiltToPerform/BuiltToPerform";
import BusinessCall from "@/components/Molecules/BusinessCall/BusinessCall";
import Faq from "@/components/Molecules/Faq/Faq";
import FeatureSet from "@/components/Molecules/FeatureSet/FeatureSet";
import Industry from "@/components/Molecules/Industry/Industry";
import KeyBenefit from "@/components/Molecules/KeyBenifit/KeyBenifit";
import KeyBenifit from "@/components/Molecules/KeyBenifit/KeyBenifit";
import OurProcess from "@/components/Molecules/OurProcess/OurProcess";
import StrugglingWithSlowSupport from "@/components/Molecules/StrugglingWithSlowSupport/StrugglingWithSlowSupport";
import VoiceAgentBannerSection from "@/components/Molecules/VoiceAgent/VoiceAgentBannerSection";
import WhyChoose from "@/components/Molecules/WhyChoose/WhyChoose";
import WhyChooseMobile from "@/components/Molecules/WhyChoose/WhyChooseMobile";
import { BuiltToPerformContent } from "@/data/content/VoiceAgent/BuiltToPerform";
import { VoiceAgentFaqs } from "@/data/content/VoiceAgent/Faqs";
import { featuresData } from "@/data/content/VoiceAgent/FeatureSet";
import { IndustryProps } from "@/data/content/VoiceAgent/Industry";
import { KeyBenefits } from "@/data/content/VoiceAgent/KeyBenifit";
import { OurProcessContent } from "@/data/content/VoiceAgent/OurProcess";
import { StrugglingWithSlowSupportContent } from "@/data/content/VoiceAgent/StrugglingWithSlowSupport";
import { VoiceAgentBannerSectionContent } from "@/data/content/VoiceAgent/VoiceAgentBannerSection";
import { WhyChooseProps } from "@/data/content/VoiceAgent/WhyChoose";
import React from "react";

const VoiceAgentPage = () => {
	return (
		<>
			<div className="relative bg-black">
				<VoiceAgentBannerSection data={VoiceAgentBannerSectionContent} />

				<BusinessCall />
				<KeyBenefit data={{ heading: KeyBenefits.heading, features: KeyBenefits.KeyBenefitsContent }} />
			</div>
			<StrugglingWithSlowSupport data={StrugglingWithSlowSupportContent} />

			<BuiltToPerform data={BuiltToPerformContent} />

			<FeatureSet data={featuresData} />

			<div className="overflow-hidden">
				<OurProcess data={OurProcessContent} />
				{/* <OmnichannelAI data={OmniChannelcards} /> */}
			</div>

			<div className="mt-[-120px]">
				<Industry data={IndustryProps} />
			</div>

			{/* <OurProcedure data={procedureSteps} /> */}

			<WhyChoose data={WhyChooseProps} />
			<WhyChooseMobile data={WhyChooseProps} />

			<Faq data={VoiceAgentFaqs} />
		</>
	);
};

export default VoiceAgentPage;
