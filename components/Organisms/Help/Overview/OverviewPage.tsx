"use client";

import CommonMistakesSection from "@/components/Molecules/HelpPage/Overview/CommonMistakesSection";
import EmbeddingSection from "@/components/Molecules/HelpPage/Overview/EmbeddingSection";
import FaqSection from "@/components/Molecules/HelpPage/Overview/FaqSection";
import HeroHeaderSection from "@/components/Molecules/HelpPage/Overview/HeroHeaderSection";
import ManagingMonitoringSection from "@/components/Molecules/HelpPage/Overview/ManagingMonitoringSection";
import ScrapeStructureSection from "@/components/Molecules/HelpPage/Overview/ScrapeStructureSection";
import SignupDashboardSection from "@/components/Molecules/HelpPage/Overview/SignupDashboardSection";
import SummarySection from "@/components/Molecules/HelpPage/Overview/SummarySection";
import TrainingProcessSection from "@/components/Molecules/HelpPage/Overview/TrainingProcessSection";
import WidgetCustomizationSection from "@/components/Molecules/HelpPage/Overview/WidgetCustomizationSection";

const OverviewPage = () => {
	return (
		<div className="max-w-[1100px] mx-auto pb-32">
			<HeroHeaderSection />
			<ScrapeStructureSection />
			<SignupDashboardSection />
			<TrainingProcessSection />
			<WidgetCustomizationSection />
			<EmbeddingSection />
			<ManagingMonitoringSection />
			<CommonMistakesSection />
			<SummarySection />
			<FaqSection />
		</div>
	);
};

export default OverviewPage;
