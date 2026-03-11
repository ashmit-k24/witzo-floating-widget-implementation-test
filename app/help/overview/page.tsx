import OverviewPage from "@/components/Organisms/Help/Overview/OverviewPage";
import { getHelpMetadata } from "@/data/seo/dashboard/help.seo";
import type { Metadata } from "next";

export async function generateMetadata(): Promise<Metadata> {
	return getHelpMetadata("overview");
}

export default function Page() {
	return <OverviewPage />;
}
