import React from "react";
import Image from "next/image";
import Link from "next/link";

interface BlogCardProps {
	title: string;
	featuredImage: string;
	slug: string;
	timeToRead: string;
	date: string;
	description?: string;
}

const BlogCard: React.FC<BlogCardProps> = ({ title, featuredImage, slug, timeToRead, date, description = "" }) => {
	return (
		<div className="group">
			<Link href={`/blog/${slug}`} className="block">
				<div className="overflow-hidden rounded-[16px] md:rounded-[20px] border border-gray-200">
					<Image
						src={featuredImage}
						width={350}
						height={500}
						alt={title}
						className="h-auto max-h-[300px] md:max-h-[384px] w-full object-cover group-hover:scale-105 transition-all duration-700"
					/>
				</div>
				<h3 className="text-xl font-semibold mt-4 text-black group-hover:underline">{title}</h3>
				<p className="text-content-body-text mt-2 line-clamp-2">{description}</p>
			</Link>
			<p className="text-sm text-gray-500 font-medium mt-4">
				{timeToRead} |{" "}
				{new Date(date).toLocaleDateString("en-IN", {
					year: "numeric",
					month: "short",
					day: "numeric",
				})}
			</p>
		</div>
	);
};

export default BlogCard;
