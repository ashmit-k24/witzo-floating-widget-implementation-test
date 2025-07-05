import { IMAGE_URLS } from "@/constants/images.constants";
import Image from "next/image";
import React from "react";

export default function OurProcedure() {
	return (
		<section className="sec-padding !pb-0">
			<div className="container">
				<h2 className="section-title-h2 text-center">
					Our Procedure on Building AI Chat Agent <br /> Based on Your Needs
				</h2>

				<div className="flex flex-col xl:flex-row gap-7 mt-10 lg:mt-20">
					<div className="w-full xl:w-8/12">
						<div className="flex flex-col md:flex-row gap-5">
							<div className="w-full md:w-4/12">
								<div className="border h-auto lg:h-[271px] border-[#BABABA] p-6 rounded-[24px] shadow-[0px_4px_13px_0px_#00000033]">
									<h3 className="text-[24px] font-nunito font-semibold text-midnightBlue leading-[1.2]">
										Define Objectives & Scope
									</h3>
									<p className="text-[#71717A] font-normal mt-6">
										First, we understand your AI agent needs and define the main objective or scope. This helps us
										create a custom plan for the chat AI agents to build for your business.
									</p>
								</div>
							</div>
							<div className="w-full md:w-8/12 h-auto lg:h-[271px] p-6 md:p-8 bg-[url('/assets/gradient-bg.webp')] rounded-[24px] bg-center bg-no-repeat bg-cover">
								<div className="flex flex-col md:flex-row items-center gap-8 h-full">
									<div className="">
										<h3 className="text-[24px] font-nunito font-semibold text-white leading-[1.2]">
											Requirements Gathering
										</h3>
										<p className="text-white font-normal mt-3">
											Once we define the objective of your AI agent, we gather all the requirements to start building
											the agent. Here, we consider specific requirements that can help make your AI chat agent stand
											out.
										</p>
									</div>
									<Image
										src={IMAGE_URLS.REQUIREMENTS_GATHERING}
										alt="Requirements Gathering"
										width={500}
										height={500}
										className="h-auto lg:w-[55%] xl:w-[60%] md:w-full object-contain"
									/>
								</div>
							</div>
						</div>

						<div className="flex flex-col md:flex-row mt-5 gap-5">
							<div className="w-full flex sm:gap-5 md:gap-0 sm:flex-row md:flex-col md:w-8/12">
								<div className="w-full h-auto lg:h-[324px] bg-[url('/assets/Monitoring-Improvements.webp')] rounded-[24px] bg-center bg-no-repeat bg-cover">
									<div className="w-full md:w-7/12 p-6 md:p-8">
										<h3 className="text-[24px] mt-3 font-nunito font-semibold text-white leading-[1.2]">
											Monitoring & Improvements
										</h3>
										<p className="text-white font-normal mt-3">
											We continue to monitor your AI chat agent after we deploy it. Our team tracks the performance of
											the AI agent and implements necessary improvements to make it better.
										</p>
									</div>
								</div>

								<div className="flex flex-col md:flex-row gap-5 mt-5">
									<div className="w-full md:w-1/2">
										<div className="border border-[#BABABA] p-6 h-auto lg:h-[280px] rounded-[24px] bg-[linear-gradient(328.08deg,_#F9DAC3_-9.45%,_#FE4D3A_17.99%,_#BD23A1_44.91%,_#7908FB_74.93%,_#471791_98.22%)]">
											<h3 className="text-[24px] font-nunito font-semibold text-white leading-[1.2]">
												Model Selection & Training
											</h3>
											<p className="text-white font-normal mt-3">
												We choose the best large language models and other AI frameworks to train the AI chat agent on
												your business data, which can make it provide custom and smart responses.
											</p>
										</div>
									</div>
									<div className="w-full md:w-1/2 h-auto lg:h-[280px] p-6 bg-[url('/assets/gradient-bg.webp')] rounded-[24px] bg-center bg-no-repeat bg-cover">
										<h3 className="text-[24px] font-nunito font-semibold text-white leading-[1.2]">
											Integration & Development
										</h3>
										<p className="text-white font-normal mt-3">
											Our conversational AI chatbot specialists integrate the AI agent in various channels of your
											business and develop it to match your brand’s tone and guidelines.
										</p>
									</div>
								</div>
							</div>

							<div className="w-full md:w-4/12">
								<div className="border flex flex-col justify-between h-auto lg:h-[623px] border-[#BABABA] p-6 rounded-[24px] shadow-[0px_4px_13px_0px_#00000033]">
									<div className="content">
										<h3 className="text-[24px] text-center font-nunito font-semibold text-midnightBlue leading-[1.2]">
											Deployment
										</h3>
										<p className="text-[#71717A] font-normal mt-3 text-center">
											The chat AI agent is then deployed on channels as per your preferences, where they are ready to
											start providing responses to customer queries or help your internal teams with their productivity.
										</p>
									</div>
									<Image
										src={IMAGE_URLS.DEPLOYMENT}
										alt="Deployment"
										width={500}
										height={500}
										className="h-auto lg:w-[70%] xl:w-[70%] md:w-full mx-auto object-contain"
									/>
								</div>
							</div>
						</div>
					</div>

					<div className="w-full xl:w-4/12 flex flex-col md:flex-row xl:flex-col gap-5">
						<div className="border flex flex-col justify-between h-auto md:h-[455px] w-full border-[#BABABA] p-6 rounded-[24px] shadow-[0px_4px_13px_0px_#00000033]">
							<div className="content">
								<h3 className="text-[24px] text-center font-nunito font-semibold text-midnightBlue leading-[1.2]">
									Conversation Flow Design
								</h3>
								<p className="text-[#71717A] font-normal my-3 text-center">
									With the main objective, scope, and requirements, our team designs a user-friendly and easily
									understandable conversational flow that matches your business’s target audience.
								</p>
							</div>
							<Image
								src={IMAGE_URLS.CONVERSATION_FLOW_DESIGN}
								alt="Conversation Flow Design"
								width={230}
								height={230}
								className="h-auto w-[235px] mx-auto object-contain"
							/>
						</div>

						<div className="w-full p-6 bg-[url('/assets/Banner_image.webp')] rounded-[24px] bg-center bg-no-repeat bg-cover">
							<div className="flex flex-col h-auto md:h-[392px] justify-between">
								<div>
									<h3 className="text-[24px] font-nunito font-semibold text-white leading-[1.2]">
										Requirements Gathering
									</h3>
									<p className="text-white font-normal mt-3">
										Once we define the objective of your AI agent, we gather all the requirements to start building the
										agent. Here, we consider specific requirements that can help make your AI chat agent stand out.
									</p>
								</div>
								<Image
									src={IMAGE_URLS.DATA_COLLECTION}
									alt="Requirements Gathering"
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
}
