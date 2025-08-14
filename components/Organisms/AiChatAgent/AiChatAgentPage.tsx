"use client";

import React, { useEffect, useState } from "react";
import { useMediaQuery } from "react-responsive";

import BuiltToPerform from "@/components/Molecules/BuiltToPerform/BuiltToPerform";
import Faq from "@/components/Molecules/Faq/Faq";
import FeatureSet from "@/components/Molecules/FeatureSet/FeatureSet";
import Industry from "@/components/Molecules/Industry/Industry";
import KeyBenefit from "@/components/Molecules/KeyBenifit/KeyBenifit";
import OmnichannelAI from "@/components/Molecules/OmnichannelAI/OmnichannelAI";
import StrugglingWithSlowSupport from "@/components/Molecules/StrugglingWithSlowSupport/StrugglingWithSlowSupport";
import VoiceAgentBannerSection from "@/components/Molecules/VoiceAgent/VoiceAgentBannerSection";
import WhyChoose from "@/components/Molecules/WhyChoose/WhyChoose";
import YourNeed from "@/components/Molecules/YourNeeds/YourNeed";
import YourNeedMobile from "@/components/Molecules/YourNeeds/YourNeedMobile";

import { BuiltToPerformContent } from "@/data/content/AiChatAgent/BuiltToPerform";
import { VoiceAgentFaqs } from "@/data/content/AiChatAgent/Faqs";
import { featuresData } from "@/data/content/AiChatAgent/FeatureSet";
import { IndustryProps } from "@/data/content/AiChatAgent/Industry";
import { OmniChannelcards } from "@/data/content/AiChatAgent/Omnichannel";
import { ServiceOffer } from "@/data/content/AiChatAgent/ServicesWeOffer";
import { StrugglingWithSlowSupportContent } from "@/data/content/AiChatAgent/StrugglingWithSlowSupport";
import { VoiceAgentBannerSectionContent } from "@/data/content/AiChatAgent/VoiceAgentBannerSection";
import { WhyChooseProps } from "@/data/content/AiChatAgent/WhyChoose";
import { YourNeedContent } from "@/data/content/AiChatAgent/YourNeed";

const AiChatAgentPage = () => {
	const [mounted, setMounted] = useState(false);

	useEffect(() => {
		setMounted(true);
	}, []);

	const isMobile = useMediaQuery({ query: "(max-width: 1024px)" });

	return (
		<>
			<div className="relative bg-black">
				<VoiceAgentBannerSection data={VoiceAgentBannerSectionContent} />
				<div className="md:-mt-30">
					<StrugglingWithSlowSupport data={StrugglingWithSlowSupportContent} />
				</div>
			</div>

			<BuiltToPerform data={BuiltToPerformContent} />

			<div className="md:-mt-24">
				<KeyBenefit
					data={{
						heading: ServiceOffer.heading,
						features: ServiceOffer.KeyBenefitsContent,
					}}
				/>
			</div>

			<div className="overflow-hidden">
				<OmnichannelAI data={OmniChannelcards} />
			</div>

			{/* ✅ Fixed conditional render */}
			{mounted && (isMobile ? <YourNeedMobile data={YourNeedContent} /> : <YourNeed data={YourNeedContent} />)}

			<Industry data={IndustryProps} />
			<FeatureSet data={featuresData} />

			<div className="sec-padding !pb-0">
				<WhyChoose data={WhyChooseProps} />
			</div>

			<div className="mt-14 md:mt-0">
				<Faq data={VoiceAgentFaqs} />
			</div>
		</>
	);
};

export default AiChatAgentPage;
