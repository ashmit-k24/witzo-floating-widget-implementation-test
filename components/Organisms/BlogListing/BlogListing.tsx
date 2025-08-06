import BlogBanner from "@/components/Molecules/BlogBanner/BlogBanner";
import BlogCardsSection from "@/components/Molecules/BlogListingPage/BlogCardsSection";
import { blogPosts } from "@/data/content/Blogs/BlogsJson";
import React from "react";

const BlogListing = () => {
	return (
		<>
			<BlogBanner />
			<BlogCardsSection data={blogPosts} />
		</>
	);
};

export default BlogListing;
