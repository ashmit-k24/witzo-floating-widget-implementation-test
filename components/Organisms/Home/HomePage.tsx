import About from "@/components/Molecules/About/About";
import Benefits from "@/components/Molecules/Benefits/Benefits";
import Comparison from "@/components/Molecules/Comparison/Comparison";
import Faq from "@/components/Molecules/Faq/Faq";
import Industry from "@/components/Molecules/Industry/Industry";
import OurProcess from "@/components/Molecules/OurProcess/OurProcess";
import Service from "@/components/Molecules/Services/Service";
import WaveGoodBye from "@/components/Molecules/WaveGoodBye/WaveGoodBye";
import WhoWeAre from "@/components/Molecules/WhoWeAre/WhoWeAre";
import OurAIAgent from "@/components/Molecules/OurAIAgent/OurAIAgent";
import Footer from "@/components/Molecules/Footer/footer";
import Fiber from "@/components/React3Fiber/Fiber";
import HeroSection from "@/components/Molecules/HeroSection/HeroSection";

export default function HomePage() {
	return (
		<>
			<Fiber />
			<HeroSection />

			<About />
			<WhoWeAre />
			<Service />
			<WaveGoodBye />
			<OurProcess />
			<Benefits />
			<Industry />
			<Comparison />
			<OurAIAgent />
			<Faq />
			<Footer />
		</>
	);
}
