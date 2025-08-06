import BlogDetailPageOrg from "@/components/Organisms/BlogDetailPage/BlogDetailPage";
import { getMetatags } from "@/lib/getMetaTags";
import { UseBlogDetail } from "@/providers/useBlogDetail";
import { Metadata } from "next";
import React from "react";

interface blogDetailPageProps {
	params: Promise<{ slug: string }>;
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
	const { slug } = await params;
	const baseUrl = process.env.BASE_URL || "https://witzo.ai" + "/blog";

	const blogData = UseBlogDetail(slug);
	const blogMeta = blogData?.meta;

	console.log(blogMeta, "blogMeta");

	return getMetatags(blogMeta, baseUrl);
}

const blogDetailPage: React.FC<blogDetailPageProps> = async ({ params }) => {
	const { slug } = await params;
	return (
		<>
			<BlogDetailPageOrg params={slug} />
		</>
	);
};

export default blogDetailPage;
