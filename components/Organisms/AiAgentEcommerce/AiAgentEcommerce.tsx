import StartYourJourney from "@/components/Molecules/BusinessCall/StartYourJourney";
import OmnichannelAI from "@/components/Molecules/OmnichannelAI/OmnichannelAI";
import OurProcess from "@/components/Molecules/OurProcess/OurProcess";
import StrugglingWithSlowSupport from "@/components/Molecules/StrugglingWithSlowSupport/StrugglingWithSlowSupport";
import VoiceAgentBannerSection from "@/components/Molecules/VoiceAgent/VoiceAgentBannerSection";
import WhyChoose from "@/components/Molecules/WhyChoose/WhyChoose";
import WhyChoose2 from "@/components/Molecules/WhyChoose/WhyChoose2";
import YourNeed from "@/components/Molecules/YourNeeds/YourNeed";
import { EcommerceBannerData } from "@/data/content/AgentEcommerce/EcommerceBannerData";
import { EcommerceOmniChannelcards } from "@/data/content/AgentEcommerce/Omnichannel";
import { OurProcessContent } from "@/data/content/AgentEcommerce/OurProcess";
import { StrugglingWithSlowSupportContent } from "@/data/content/AgentEcommerce/StrugglingWithSlowSupport";
import { WhyChooseProps } from "@/data/content/AgentEcommerce/WhyChoose";
import { YourNeedContent } from "@/data/content/AgentEcommerce/YourNeed";

export default function AiAgentEcommerce() {
	return (
		<>
			<div className="relative bg-VariantBlack">
				<VoiceAgentBannerSection data={EcommerceBannerData} />
				<StartYourJourney />
				<div className="-mt-20">
					<StrugglingWithSlowSupport data={StrugglingWithSlowSupportContent} />
				</div>
			</div>

			<div className="sec-padding !pt-0 bg-VariantBlack">
				<WhyChoose2 data={WhyChooseProps} customPadding={""} />
			</div>

			<OurProcess data={OurProcessContent} />
			<div className="-mt-30">
				<OmnichannelAI data={EcommerceOmniChannelcards} />
			</div>

			<YourNeed data={YourNeedContent} />

			{/* <Faq data={EcommerceFaqs} customPadding={""} /> */}
		</>
	);
}
