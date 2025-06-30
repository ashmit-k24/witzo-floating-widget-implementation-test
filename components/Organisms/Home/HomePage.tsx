import About from "@/components/Molecules/About/About";
import Benefits from "@/components/Molecules/Benefits/Benefits";
import Comparison from "@/components/Molecules/Comparison/Comparison";
import HeroSection from "@/components/Molecules/HeroSection/HeroSection";
import Industry from "@/components/Molecules/Industry/Industry";
import OurProcess from "@/components/Molecules/OurProcess/OurProcess";
import Service from "@/components/Molecules/Services/Service";
import WaveGoodBye from "@/components/Molecules/WaveGoodBye/WaveGoodBye";
import WhoWeAre from "@/components/Molecules/WhoWeAre/WhoWeAre";
import React from "react";

export default function HomePage() {
	return (
		<>
			<HeroSection />
			<About />
			<WhoWeAre />
			<Service />
			<WaveGoodBye />
			<OurProcess />
			<Benefits />
			<Industry />
			<Comparison />
		</>
	);
}
