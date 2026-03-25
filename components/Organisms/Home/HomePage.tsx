"use client";

import HeroSection from "@/components/Molecules/HeroSection/HeroSection";
import WhyChoose from "@/components/Molecules/WhyChoose/WhyChoose";
import TextRevealSection from "@/components/Organisms/Home/TextRevealSection";
import LogoCustomer from "@/components/Molecules/LogoSection/LogoCustomer";
import FeatureTabs from "@/components/Organisms/Home/FeatureTabs";
import Faq from "@/components/Molecules/Faq/Faq";
import CTASection from "@/components/Molecules/HomePageNew/CTASection";
import PricingSection from "@/components/Molecules/HomePageNew/PricingSection";
import HowItWorks from "@/components/Molecules/HowItWorks/HowItWorks";
import InjectToAnyPlatform from "@/components/Molecules/HomePageNew/InjectToAnyPlatform";
import CustomerService from "@/components/Molecules/HomePageNew/CustomerService";
import GetACrewCtaSection from "@/components/Molecules/HomePageNew/GetACrewCtaSection";
import WhyChooseWitzo from "@/components/Molecules/HomePageNew/WhyChooseWitzo";
import FAQSection from "@/components/Molecules/HomePageNew/FAQSection";
import Script from "next/script";

export default function HomePage() {
	return (
		<>
			<HeroSection />
			<TextRevealSection />
			<HowItWorks />
			<InjectToAnyPlatform />
			<CustomerService />
			<PricingSection />
			<GetACrewCtaSection />
			<WhyChooseWitzo />
			<CTASection />
			<FAQSection />

			{/* <LogoCustomer />
			<FeatureTabs />
			<PricingSection />
			<Faq />
			<CTASection /> */}

			<Script
				src="https://api.uat.witzo.ai/api/v1/embed/wk_a75016f595a749e383dbff63c57d51b1.js"
				strategy="lazyOnload"
			/>
		</>
	);
}
