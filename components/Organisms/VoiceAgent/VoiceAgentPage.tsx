import BuiltToPerform from "@/components/Molecules/BuiltToPerform/BuiltToPerform";
import FeatureSet from "@/components/Molecules/FeatureSet/FeatureSet";
import OmnichannelAI from "@/components/Molecules/OmnichannelAI/OmnichannelAI";
import OurProcess from "@/components/Molecules/OurProcess/OurProcess";
import StrugglingWithSlowSupport from "@/components/Molecules/StrugglingWithSlowSupport/StrugglingWithSlowSupport";
import VoiceAgentBannerSection from "@/components/Molecules/VoiceAgent/VoiceAgentBannerSection";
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
		</>
	);
};

export default VoiceAgentPage;
