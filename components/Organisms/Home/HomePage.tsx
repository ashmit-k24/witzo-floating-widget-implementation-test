"use client";

import HeroSection from "@/components/Molecules/HeroSection/HeroSection";
import WhyChoose from "@/components/Molecules/WhyChoose/WhyChoose";
import HowItWorks from "@/components/Molecules/HowItWorks/HowItWorks";
import TextRevealSection from "@/components/Organisms/Home/TextRevealSection";
import LogoCustomer from "@/components/Molecules/LogoSection/LogoCustomer";
import FeatureTabs from "@/components/Organisms/Home/FeatureTabs";
import PricingSection from "@/components/Molecules/Homepage/PricingSection";
import Faq from "@/components/Molecules/Faq/Faq";
import CTASection from "@/components/Organisms/Home/CTASection";
import FadeInUp from "@/components/Animations/FadeInUp";

export default function HomePage() {
	return (
		<>
			<HeroSection />
			<TextRevealSection />
			<WhyChoose
				data={{
					Heading: "",
					card: [],
				}}
			/>
			<HowItWorks />
			<LogoCustomer />
			<FeatureTabs />
			<PricingSection />
			<Faq />
			<CTASection />
		</>
	);
}
