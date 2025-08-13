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
	const getBorderClasses = (index: number) => {
		const total = data.features.length;
		const isLast = index === total - 1;

		const isLastInRowLg = (index + 1) % 3 === 0;
		const isLastInRowSm = (index + 1) % 2 === 0;

		const itemsPerRowLg = 3;
		const isInLastRowLg = index >= Math.floor((total - 1) / itemsPerRowLg) * itemsPerRowLg;

		const itemsPerRowSm = 2;
		const isInLastRowSm = index >= Math.floor((total - 1) / itemsPerRowSm) * itemsPerRowSm;

		const borderR = isLast || isLastInRowLg ? "lg:border-r-0" : "lg:border-r";
		const borderRSm = isLast || isLastInRowSm ? "sm:border-r-0" : "sm:border-r";
		const borderB = isInLastRowLg ? "lg:border-b-0" : "";
		const borderBSm = isInLastRowSm ? "sm:border-b-0" : "";

		return `border-b border-white/25 pt-6 pl-6 pr-10 pb-10 ${borderR} ${borderRSm} ${borderB} ${borderBSm}`;
	};

	return (
		<section
			className="sec-padding bg-cover bg-center hidden xl:block relative"
			style={{ backgroundImage: "url('/assets/Benefits-bg.webp')" }}
		>
			<div className="container">
				<div className="top-section mb-10 md:mb-16">
					<h2 className="section-title-h2 text-white" dangerouslySetInnerHTML={{ __html: data.heading || "" }} />
				</div>

				<div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-0 ">
					{data.features.map((feature, index) => (
						<div key={index} className={`cards flex flex-col ${getBorderClasses(index)}`}>
							<p className="text-[#fffefdc0] text-[20px] mb-14">{feature.number}</p>
							<h3 className="text-white mb-3 text-[20px]">{feature.title}</h3>
							<p className="text-[#fffefdbf]">{feature.description}</p>
						</div>
					))}
				</div>
			</div>
		</section>
	);
};

export default YourNeed;
