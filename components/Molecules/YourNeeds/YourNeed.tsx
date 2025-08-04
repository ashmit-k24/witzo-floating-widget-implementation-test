import React from "react";

interface Feature {
	number: string;
	title: string;
	description: string;
}

interface YourNeedProps {
	data: {
		heading: string;
		features: Feature[];
	};
}

const YourNeed: React.FC<YourNeedProps> = ({ data }) => {
	return (
		<section
			className="sec-padding bg-cover bg-center relative"
			style={{ backgroundImage: "url('/assets/Benefits-bg.webp')" }}
		>
			<div className="container">
				<div className="top-section mb-16">
					<h2 className="section-title-h2 text-white">{data.heading || ""}</h2>
				</div>

				<div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-0">
					{data.features.map((feature, index) => (
						<div key={index} className="cards flex flex-col border-r border-b border-white/25 pt-6 pl-6 pr-10 pb-10">
							<p className="text-[#fffefdc0] text-[20px] mb-14">{feature.number}</p>
							<h3 className="text-white mb-3 text-[20px]">{feature.title}</h3>
							<p className="text-[#fffefd95]">{feature.description}</p>
						</div>
					))}
				</div>
			</div>
		</section>
	);
};

export default YourNeed;
