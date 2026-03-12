import React from "react";

interface BlogContentData {
	content: React.ReactNode;
}

interface BlogContentSectionProps {
	data: BlogContentData;
}

const BlogContentSection: React.FC<BlogContentSectionProps> = ({ data }) => {
	if (!data) return null;

	return (
		<section className="py-16" data-nav-theme="dark-text">
			<div className="container">
				{/* Render blog content */}
				<div className=" sm:w-9/12 mx-auto">
					<div className="blog-content-rendered">{data.content}</div>
				</div>
			</div>
		</section>
	);
};

export default BlogContentSection;
