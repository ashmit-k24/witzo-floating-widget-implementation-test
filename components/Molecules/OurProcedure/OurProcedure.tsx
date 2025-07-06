import { IMAGE_URLS } from "@/constants/images.constants";
import Image from "next/image";
import React from "react";

interface ProcedureStep {
	title: string;
	desc: string;
	image?: string;
	background?: string;
}

interface OurProcedureProps {
	data: {
		heading: string;
		defineObjectives: ProcedureStep;
		requirementsGathering: ProcedureStep;
		monitoringImprovements: ProcedureStep;
		modelSelection: ProcedureStep;
		integrationDevelopment: ProcedureStep;
		deployment: ProcedureStep;
		conversationFlow: ProcedureStep;
		dataCollection: ProcedureStep;
	};
}

const OurProcedure: React.FC<OurProcedureProps> = ({ data }) => {
	const {
		heading,
		defineObjectives,
		requirementsGathering,
		monitoringImprovements,
		modelSelection,
		integrationDevelopment,
		deployment,
		conversationFlow,
		dataCollection,
	} = data;

	return (
		<section className="sec-padding !pb-0">
			<div className="container">
				<h2 className="section-title-h2 text-center max-w-[941px] mx-auto ">{heading || ""}</h2>

				<div className="flex flex-col xl:flex-row gap-7 mt-10 lg:mt-20">
					<div className="w-full xl:w-8/12">
						{/* Row 1 */}
						<div className="flex flex-col md:flex-row gap-5">
							{/* Define Objectives & Scope */}
							<div className="w-full md:w-4/12">
								<div className="border h-auto lg:h-[271px] border-[#BABABA] p-6 rounded-[24px] shadow-[0px_4px_13px_0px_#00000033]">
									<h3 className="text-[24px] font-nunito font-semibold text-midnightBlue leading-[1.2]">
										{defineObjectives.title}
									</h3>
									<p className="text-[#71717A] font-normal mt-6">{defineObjectives.desc}</p>
								</div>
							</div>
							{/* Requirements Gathering */}
							<div className="w-full md:w-8/12 h-auto lg:h-[271px] p-6 md:p-8 bg-[url('/assets/gradient-bg.webp')] rounded-[24px] bg-center bg-no-repeat bg-cover">
								<div className="flex flex-col md:flex-row items-center gap-8 h-full">
									<div>
										<h3 className="text-[24px] font-nunito font-semibold text-white leading-[1.2]">
											{requirementsGathering.title}
										</h3>
										<p className="text-white font-normal mt-3">{requirementsGathering.desc}</p>
									</div>
									<Image
										src={requirementsGathering.image || "/assets/placeholder.webp"}
										alt={requirementsGathering.title}
										width={500}
										height={500}
										className="h-auto lg:w-[55%] xl:w-[60%] md:w-full object-contain"
									/>
								</div>
							</div>
						</div>

						{/* Row 2 */}
						<div className="flex flex-col md:flex-row mt-5 gap-5">
							{/* Monitoring & Improvements */}
							<div className="w-full flex sm:gap-5 md:gap-0 sm:flex-row md:flex-col md:w-8/12">
								<div
									className="w-full h-auto lg:h-[324px] rounded-[24px] bg-center bg-no-repeat bg-cover"
									style={{ backgroundImage: `url('${monitoringImprovements.background}')` }}
								>
									<div className="w-full md:w-7/12 p-6 md:p-8">
										<h3 className="text-[24px] mt-3 font-nunito font-semibold text-white leading-[1.2]">
											{monitoringImprovements.title}
										</h3>
										<p className="text-white font-normal mt-3">{monitoringImprovements.desc}</p>
									</div>
								</div>

								<div className="flex flex-col md:flex-row gap-5 mt-5">
									{/* Model Selection & Training */}
									<div className="w-full md:w-1/2">
										<div className="border border-[#BABABA] p-6 h-auto lg:h-[280px] rounded-[24px] bg-[linear-gradient(328.08deg,_#F9DAC3_-9.45%,_#FE4D3A_17.99%,_#BD23A1_44.91%,_#7908FB_74.93%,_#471791_98.22%)]">
											<h3 className="text-[24px] font-nunito font-semibold text-white leading-[1.2]">
												{modelSelection.title}
											</h3>
											<p className="text-white font-normal mt-3">{modelSelection.desc}</p>
										</div>
									</div>
									{/* Integration & Development */}
									<div className="w-full md:w-1/2 h-auto lg:h-[280px] p-6 bg-[url('/assets/gradient-bg.webp')] rounded-[24px] bg-center bg-no-repeat bg-cover">
										<h3 className="text-[24px] font-nunito font-semibold text-white leading-[1.2]">
											{integrationDevelopment.title}
										</h3>
										<p className="text-white font-normal mt-3">{integrationDevelopment.desc}</p>
									</div>
								</div>
							</div>

							{/* Deployment */}
							<div className="w-full md:w-4/12">
								<div className="border flex flex-col justify-between h-auto lg:h-[623px] border-[#BABABA] p-6 rounded-[24px] shadow-[0px_4px_13px_0px_#00000033]">
									<div className="content">
										<h3 className="text-[24px] text-center font-nunito font-semibold text-midnightBlue leading-[1.2]">
											{deployment.title}
										</h3>
										<p className="text-[#71717A] font-normal mt-3 text-center">{deployment.desc}</p>
									</div>
									<Image
										src={deployment.image || "/assets/placeholder.webp"}
										alt={deployment.title}
										width={500}
										height={500}
										className="h-auto lg:w-[70%] xl:w-[70%] md:w-full mx-auto object-contain"
									/>
								</div>
							</div>
						</div>
					</div>

					{/* Right Column */}
					<div className="w-full xl:w-4/12 flex flex-col md:flex-row xl:flex-col gap-5">
						{/* Conversation Flow Design */}
						<div className="border flex flex-col justify-between h-auto md:h-[455px] w-full border-[#BABABA] p-6 rounded-[24px] shadow-[0px_4px_13px_0px_#00000033]">
							<div className="content">
								<h3 className="text-[24px] text-center font-nunito font-semibold text-midnightBlue leading-[1.2]">
									{conversationFlow.title}
								</h3>
								<p className="text-[#71717A] font-normal my-3 text-center">{conversationFlow.desc}</p>
							</div>
							<Image
								src={conversationFlow.image || "/assets/placeholder.webp"}
								alt={conversationFlow.title}
								width={230}
								height={230}
								className="h-auto w-[235px] mx-auto object-contain"
							/>
						</div>

						{/* Data Collection */}
						<div
							className="w-full p-6 rounded-[24px] bg-center bg-no-repeat bg-cover"
							style={{ backgroundImage: `url('${dataCollection.background}')` }}
						>
							<div className="flex flex-col h-auto md:h-[392px] justify-between">
								<div>
									<h3 className="text-[24px] font-nunito font-semibold text-white leading-[1.2]">
										{dataCollection.title}
									</h3>
									<p className="text-white font-normal mt-3">{dataCollection.desc}</p>
								</div>
								<Image
									src={dataCollection.image || "/assets/placeholder.webp"}
									alt={dataCollection.title}
									width={500}
									height={500}
									className="h-auto w-auto mx-auto mt-6 md:mt-0 object-contain"
								/>
							</div>
						</div>
					</div>
				</div>
			</div>
		</section>
	);
};

export default OurProcedure;
