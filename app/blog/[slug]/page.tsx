import BlogDetailPageOrg from "@/components/Organisms/BlogDetailPage/BlogDetailPage";
import { getMetatags } from "@/lib/getMetaTags";
import { useBlogDetail } from "@/providers/useBlogDetail";
import { Metadata } from "next";
import React from "react";

interface blogDetailPageProps {
	params: any;
}

export async function generateMetadata({ params }: { params: any }): Promise<Metadata> {
	const slug = params?.slug;
	const baseUrl = process.env.BASE_URL || "https://witzo.ai" + "/blog";
	const blogData = useBlogDetail(slug);
	const blogMeta = blogData?.meta;

	console.log(blogMeta, "blogMeta");

	return getMetatags(blogMeta, baseUrl);
}

const blogDetailPage: React.FC<blogDetailPageProps> = ({ params }) => {
	const slug = params?.slug;
	return (
		<>
			<BlogDetailPageOrg params={slug} />
		</>
	);
};

export default blogDetailPage;
