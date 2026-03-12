import { getHelpMetadata } from "@/data/seo/dashboard/help.seo";
import type { Metadata } from "next";
import { redirect } from "next/navigation";

export async function generateMetadata(): Promise<Metadata> {
	return getHelpMetadata("help");
}

export default function HelpIndexPage() {
	redirect("/help/overview");
}
