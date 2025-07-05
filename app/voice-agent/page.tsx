import Faq from "@/components/Molecules/Faq/Faq";
import Footer from "@/components/Molecules/Footer/footer";
import WhyChoose from "@/components/Molecules/WhyChoose/WhyChoose";
import VoiceAgentPage from "@/components/Organisms/VoiceAgent/VoiceAgentPage";
import React from "react";

const page = () => {
	return (
		<>
			<VoiceAgentPage />
			<WhyChoose />
			<Faq />
			<Footer />
		</>
	);
};

export default page;
