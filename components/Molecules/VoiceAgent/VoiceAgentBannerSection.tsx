import React from "react";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Button } from "@/components/ui/button";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import AnimatedButton from "@/components/Atoms/AnimatedButton/animatedButton";

const VoiceAgentBannerSection = () => {
	return (
		<section className="VoiceAgentBannerSection sec-padding  relative z-20">
			<div className="container">
				<div className="flex items-center flex-wrap lg:flex-nowrap gap-10">
					<div className="w-full lg:w-7/12">
						<div className="content">
							<h1 className="text-white text-3xl font-bold mb-2">AI Chat Agent Development Company</h1>
							<span className="text-white text-lg block mb-4">for Instant, Human-Like Customer Conversations</span>
							<p className="text-white">
								Effortlessly handle 10k+ customer queries while reducing overhead costs by 70%! Choose Witzo for AI
								chatbot agent development and seamless integration into your business channels.
							</p>
						</div>
					</div>

					<div
						className="form-container
    relative w-full lg:w-[548px] my-20 z-0
    before:content-['']
    before:absolute
    before:inset-[-2px]
    before:rounded-[20px]
    before:p-[2px]
    before:bg-gradient-to-br
    before:from-white/60
    before:to-white/20
    before:z-[1]
    before:mask
    before:[mask-composite:exclude]
    before:[-webkit-mask-composite:xor]
    before:[-webkit-mask:linear-gradient(#fff_0_0)_content-box,linear-gradient(#fff_0_0)]
    before:[mask:linear-gradient(#fff_0_0)_content-box,linear-gradient(#fff_0_0)]
  "
					>
						<div className="relative z-10 w-full h-fit bg-black rounded-[20px] p-8">
							<div className="top-section flex items-center justify-center max-w-[893px] mx-auto mb-15">
								<div className="flex-1 flex items-center">
									<div className="w-full h-px bg-gradient-to-r from-transparent via-white to-white"></div>
									<div className="w-2 h-2 bg-white rounded-full flex-shrink-0"></div>
								</div>

								<div className="mx-[16px]">
									<div className="p-[1px] rounded-full bg-gradient-to-r from-[#F9DAC3] via-[#FE4D3A] to-[#7908FB] hover:shadow-lg transition-all duration-300">
										<button className="bg-black text-white px-[16.5px] py-[12.5px] rounded-full font-normal text-sm md:text-base hover:bg-gradient-to-r from-[#F9DAC3] via-[#FE4D3A] to-[#7908FB] transition-all duration-300 ease-in-out transform hover:scale-105 focus:outline-none w-full">
											Book a demo to see Our AI Agent in action
										</button>
									</div>
								</div>

								<div className="flex-1 flex items-center">
									<div className="w-2 h-2 bg-white rounded-full flex-shrink-0"></div>
									<div className="w-full h-px bg-gradient-to-l from-transparent via-white to-white"></div>
								</div>
							</div>
							<form>
								<div className="form-group flex gap-3 mb-[30px]">
									<div className="w-1/2">
										<Input
											id="firstName"
											className="py-6 px-3.5 bg-white/5 text-[15px] font-normal leading-[100%] tracking-[-0.04em] placeholder:text-white/70 border border-white/20"
											name="firstName"
											placeholder="John"
										/>
									</div>
									<div className="w-1/2">
										<Input
											id="lastName"
											className="py-6 px-3.5 bg-white/5 text-[15px] font-normal leading-[100%] tracking-[-0.04em] placeholder:text-white/70 border border-white/20"
											name="lastName"
											placeholder="Doe"
										/>
									</div>
								</div>

								<div className="form-group flex gap-3 mb-[30px]">
									<div className="w-1/2">
										<Input
											id="email"
											className="py-6 px-3.5 bg-white/5 text-[15px] font-normal leading-[100%] tracking-[-0.04em] placeholder:text-white/70 border border-white/20"
											name="email"
											type="email"
											placeholder="john@company.com"
										/>
									</div>
									<div className="w-1/2">
										<Input
											id="phone"
											className="py-6 px-3.5 bg-white/5 text-[15px] font-normal leading-[100%] tracking-[-0.04em] placeholder:text-white/70 border border-white/20"
											name="phone"
											type="tel"
											placeholder="+91 9876543210"
										/>
									</div>
								</div>

								<div className="form-group mb-[30px]">
									<Select>
										<SelectTrigger
											id="industry"
											className="w-full py-6 px-3.5 bg-white/5 text-[15px] font-normal leading-[100%] tracking-[-0.04em] !text-white/70 border border-white/20"
										>
											<SelectValue placeholder="Choose an industry" />
										</SelectTrigger>
										<SelectContent className="w-full">
											<SelectItem value="ecommerce">E-commerce</SelectItem>
											<SelectItem value="finance">Finance</SelectItem>
											<SelectItem value="education">Education</SelectItem>
											<SelectItem value="healthcare">Healthcare</SelectItem>
											<SelectItem value="real-estate">Real Estate</SelectItem>
										</SelectContent>
									</Select>
								</div>

								<div className="form-group mb-4">
									<Textarea
										id="message"
										name="message"
										className="w-full h-[103px] py-6 px-3.5 bg-white/5 text-[15px] font-normal leading-[100%] tracking-[-0.04em] placeholder:!text-white/70 border border-white/20"
										placeholder="Message"
									/>
								</div>

								<div className="flex justify-center mt-7">
									<AnimatedButton type="submit" variant="filled">
										Submit
									</AnimatedButton>
								</div>
							</form>
						</div>
					</div>
				</div>
			</div>
		</section>
	);
};

export default VoiceAgentBannerSection;
