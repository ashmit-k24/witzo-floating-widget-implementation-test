import Faq from "@/components/Molecules/Faq/Faq";
import Industry from "@/components/Molecules/Industry/Industry";
import OurProcedure from "@/components/Molecules/OurProcedure/OurProcedure";
import WhyChoose from "@/components/Molecules/WhyChoose/WhyChoose";
import VoiceAgentPage from "@/components/Organisms/VoiceAgent/VoiceAgentPage";
import React from "react";

const page = () => {
	return (
		<>
			<VoiceAgentPage />

			<OurProcedure />
			<Industry />
			<WhyChoose />

			<Faq />
		</>
	);
};

export default page;
