import AboutBanner from "@/components/Molecules/AboutBanner/AboutBanner";
import BirthOfWitzo from "@/components/Molecules/BirthOfWitzo/BirthOfWitzo";
import CtaSection from "@/components/Molecules/CtaSection/CtaSection";
import LogoMarquee from "@/components/Molecules/LogoSection/LogoSection";
import OurSolution from "@/components/Molecules/OurSolution/OurSolution";
import OurSuccess from "@/components/Molecules/OurSuccess/OurSuccess";
import WhyChooseUs from "@/components/Molecules/WhyChooseUs/WhyChooseUs";

const AboutUsPage = () => {
	return (
		<>
			<AboutBanner />
			<OurSuccess />
			<BirthOfWitzo />
			<LogoMarquee upperLogos={[]} lowerLogos={[]} />
			<OurSolution />
			<WhyChooseUs />
			<CtaSection />
		</>
	);
};

export default AboutUsPage;
