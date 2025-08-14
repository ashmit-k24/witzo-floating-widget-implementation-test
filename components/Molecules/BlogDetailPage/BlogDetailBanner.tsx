import React from "react";

interface BlogMeta {
	description?: string;
}

interface BlogData {
	title: string;
	meta?: BlogMeta;
	date: string;
	timeToRead: string;
}

interface BlogDetailBannerProps {
	data: BlogData;
}

const BlogDetailBanner: React.FC<BlogDetailBannerProps> = ({ data }) => {
	return (
		<section
			className="BlogDetailBanner sec-padding relative z-10 bg-black
      before:content-[''] before:absolute before:w-full before:-top-[70%] before:h-[170%]
      before:bg-[url('/assets/VoiceAgent/bg-element.webp')] before:bg-no-repeat before:bg-top before:bg-cover before:z-[-10]"
		>
			<div className="container">
				<div className="content pt-10 max-w-4xl">
					<h1 className="text-white/90 font-bold mb-4 mt-7 md:mt-0 !leading-[1.1]">{data?.title}</h1>

					{data?.meta?.description && <p className="text-white/70 text-base mb-6">{data.meta.description}</p>}

					<p className="text-white/50 text-sm">
						{new Date(data?.date).toLocaleDateString("en-IN", {
							year: "numeric",
							month: "short",
							day: "numeric",
						})}{" "}
						• {data?.timeToRead}
					</p>
				</div>
			</div>
		</section>
	);
};

export default BlogDetailBanner;
