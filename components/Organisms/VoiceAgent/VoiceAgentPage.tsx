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
import { OmniChannelcards } from "@/data/content/VoiceAgent/Omnichannel";
import React from "react";

const VoiceAgentPage = () => {
	return (
		<>
			<div className="relative bg-black">
				<VoiceAgentBannerSection />
				<StrugglingWithSlowSupport />
			</div>
			<BuiltToPerform />
			<div className="overflow-hidden">
				<OurProcess />
				<OmnichannelAI data={OmniChannelcards} />
			</div>

			<FeatureSet />

			<OurProcedure />
			<Industry />
			<WhyChoose />

			<Faq />
		</>
	);
};

export default VoiceAgentPage;
