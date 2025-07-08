import About from "@/components/Molecules/About/About";
import Benefits from "@/components/Molecules/Benefits/Benefits";
import TrustedBy from "@/components/Molecules/Benefits/TrustedBy";
import Comparison from "@/components/Molecules/Comparison/Comparison";
import Faq from "@/components/Molecules/Faq/Faq";
import HeroSection from "@/components/Molecules/HeroSection/HeroSection";
import Industry from "@/components/Molecules/Industry/Industry";
import OurAIAgent from "@/components/Molecules/OurAIAgent/OurAIAgent";
import OurProcess from "@/components/Molecules/OurProcess/OurProcess";
import Service from "@/components/Molecules/Services/Service";
import WaveGoodBye from "@/components/Molecules/WaveGoodBye/WaveGoodBye";
import WhoWeAre from "@/components/Molecules/WhoWeAre/WhoWeAre";
// import Fiber from "@/components/React3Fiber/Fiber";
import { HomeFaqs } from "@/data/content/Home/Faqs";
import { IndustryProps } from "@/data/content/Home/Industry";
import { OurProcessContent } from "@/data/content/VoiceAgent/OurProcess";

export default function HomePage() {
	return (
		<>
			{/* <Fiber /> */}
			<HeroSection />
			<About />
			<WhoWeAre />

			<Service />
			<TrustedBy />
			<WaveGoodBye />
			<OurProcess data={OurProcessContent} />
			<Benefits />
			<Industry data={IndustryProps} />
			<Comparison />
			<OurAIAgent />
			<Faq data={HomeFaqs} />
		</>
	);
}
