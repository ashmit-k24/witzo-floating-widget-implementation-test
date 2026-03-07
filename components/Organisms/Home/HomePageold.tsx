"use client";

import Benefits from "@/components/Molecules/Benefits/Benefits";
import Faq from "@/components/Molecules/Faq/Faq";
import HeroSection from "@/components/Molecules/HeroSection/HeroSection";
import LaunchOnPlatform from "@/components/Molecules/HeroSection/LaunchOnPlatform";
import DiscoverTheWitzo from "@/components/Molecules/Homepage/DiscoverTheWitzo";
import PricingSection from "@/components/Molecules/Homepage/PricingSection";
import OurProcess from "@/components/Molecules/OurProcess/OurProcess";
import WaveGoodBye from "@/components/Molecules/WaveGoodBye/WaveGoodBye";
import { OurProcessContent } from "@/data/content/AgentEcommerce/OurProcess";

export default function HomePageOld() {
	return (
		<>
			<HeroSection />
			<LaunchOnPlatform />
			<DiscoverTheWitzo />
			<Benefits />
			<WaveGoodBye />
			<OurProcess data={OurProcessContent} />
			<div className="overflow-hidden">
				<PricingSection />
				<Faq />
			</div>
		</>
	);
}
