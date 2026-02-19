"use client";

import EmbedCodeTab from "@/components/Molecules/Dashboard/EmbedCodeTab/EmbedCodeTab";
import ShinyText from "@/components/ShinyText";

export default function EmbedPage() {
	return (
		<div className="px-10 space-y-6 pt-6 pb-15 bg-gradient-to-r from-[#F4F4FF] to-[#FFF1F9] min-h-screen">
			<div className="max-w-7xl mx-auto ">
				<div className="mb-6">
					<h1>
						<ShinyText text="Embed Code" className="text-4xl" color="#111111" shineColor="#878787ff" />
					</h1>
					<p className="text-gray-600 mt-1">Get the installation code for your website</p>
				</div>
				<EmbedCodeTab mode="standalone" />
			</div>
		</div>
	);
}
