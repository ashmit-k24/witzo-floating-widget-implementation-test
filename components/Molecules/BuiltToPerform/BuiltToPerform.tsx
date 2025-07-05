import React from "react";

const performanceSectionData = {
	heading: "Built to Perform at Scale With Measurable Results",
	cards: [
		{ value: "98%", label: "CSAT" },
		{ value: "90%", label: "Containment Rate" },
		{ value: "95%", label: "Response Accuracy" },
		{ value: "1 s >", label: "Time to First Response" },
		{ value: "75%", label: "for B2B setups Lead Rate" },
	],
};

const BuiltToPerform = () => {
	const { heading, cards } = performanceSectionData;

	return (
		<section className="BuiltToPerform sec-padding !pb-0 relative overflow-hidden">
			<div className="container">
				<h2 className="text-center section-title-h2">{heading}</h2>

				<div className="flex justify-center gap-6 mt-10 md:mt-20 flex-wrap">
					{cards.map((item, index) => (
						<div
							key={index}
							className="card rounded-[50%] w-[238px] h-[238px] flex flex-col justify-center border border-[#8F8F8F] items-center"
						>
							<h3 className="text-[60px] font-normal leading-[110%] tracking-[-0.03em] text-transparent bg-clip-text bg-[linear-gradient(292.01deg,#F9DAC3_3.52%,#FE4D3A_25.14%,#BD23A1_46.34%,#7908FB_69.99%,#471791_88.35%)]">
								{item.value}
							</h3>
							<p className="text-[#8F8F8F] w-7/12 text-center text-[18px] font-medium leading-[150%] tracking-[-0.01em]">
								{item.label}
							</p>
						</div>
					))}
				</div>
			</div>

			{/* Background Glows */}
			<div className="absolute -top-14 -z-10 -left-32 bg-[linear-gradient(340.09deg,_#F9DAC3_2.55%,_#FE4D3A_24.89%,_#BD23A1_46.81%,_#7908FB_71.26%,_#471791_90.23%)] w-[250px] h-[250px] rounded-[50%] blur-[100px] opacity-50"></div>
			<div className="absolute -top-14 -z-10 -right-32 bg-[linear-gradient(340.09deg,_#F9DAC3_2.55%,_#FE4D3A_24.89%,_#BD23A1_46.81%,_#7908FB_71.26%,_#471791_90.23%)] w-[250px] h-[250px] rounded-[50%] blur-[100px] opacity-40"></div>
		</section>
	);
};

export default BuiltToPerform;
