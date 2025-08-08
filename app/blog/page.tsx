import BlogListing from "@/components/Organisms/BlogListing/BlogListing";
import { blogSeo } from "@/data/seo/blog.seo";
import { getMetatags } from "@/lib/getMetaTags";
import { Metadata } from "next";
import React, { Suspense } from "react";

export async function generateMetadata(): Promise<Metadata> {
	const baseUrl = process.env.BASE_URL || "https://witzo.ai";
	return getMetatags(blogSeo, baseUrl);
}
const page = () => {
	return (
		<>
			<Suspense fallback={<div className="h-screen flex items-center justify-center">Loading...</div>}>
				<BlogListing />
			</Suspense>
		</>
	);
};

export default page;
