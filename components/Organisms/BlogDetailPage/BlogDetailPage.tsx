import React from "react";
import BlogDetailBanner from "../../Molecules/BlogDetailPage/BlogDetailBanner";
import BlogContentSection from "@/components/Molecules/BlogDetailPage/BlogContentSection";
import { UseBlogDetail } from "@/providers/useBlogDetail";

interface BlogDetailOrgPageProps {
	params: string;
}

const BlogDetailPageOrg: React.FC<BlogDetailOrgPageProps> = ({ params }) => {
	const blogData = UseBlogDetail(params);

	if (!blogData) {
		return <p>Blog not found</p>; // or use `notFound()`
	}

	return (
		<>
			<BlogDetailBanner data={blogData} />
			<BlogContentSection data={blogData} />
		</>
	);
};

export default BlogDetailPageOrg;
