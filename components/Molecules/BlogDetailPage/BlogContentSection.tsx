import React from "react";

interface BlogContentSectionProps {
	data: any;
}

const BlogContentSection: React.FC<BlogContentSectionProps> = ({ data }) => {
	if (!data) return null;

	return (
		<section className="py-16">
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
