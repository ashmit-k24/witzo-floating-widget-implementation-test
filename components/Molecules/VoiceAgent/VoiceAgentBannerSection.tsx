"use client";
import { ContactFormDetails, useCreateContact } from "@/providers/contactForm";
import { useState, useEffect } from "react";
import Lottie from "react-lottie-player";
import ContactForm from "../ContactForm/ContactForm";

interface FormValues {
	firstName: string;
	lastName: string;
	email: string;
	phone: string;
	industry: ContactFormDetails["industry"];
	message: string;
}

const initialValues: FormValues = {
	firstName: "",
	lastName: "",
	email: "",
	phone: "",
	industry: "" as ContactFormDetails["industry"],
	message: "",
};

export interface VoiceAgentBannerSectionData {
	heading: string;
	lottie_image: string; // dynamic path from public
	description: string;
}

interface VoiceAgentBannerSectionProps {
	data: VoiceAgentBannerSectionData;
}

const VoiceAgentBannerSection: React.FC<VoiceAgentBannerSectionProps> = ({ data }) => {
	const { mutate } = useCreateContact();
	const [status, setStatus] = useState<string>("");
	const [lottieData, setLottieData] = useState<any>(null);

	useEffect(() => {
		if (data.lottie_image) {
			fetch(data.lottie_image)
				.then((res) => res.json())
				.then((json) => setLottieData(json))
				.catch((err) => console.error("Error loading Lottie file:", err));
		}
	}, [data.lottie_image]);

	return (
		<section className="VoiceAgentBannerSection sec-padding relative z-20">
			<div className="container">
				<div className="flex flex-wrap lg:flex-nowrap gap-10 lg:gap-16">
					<div className="w-full lg:w-7/12">
						<div className="content pt-10 md:pt-10 lg:pt-16">
							{lottieData && (
								<Lottie
									loop
									animationData={lottieData}
									play
									className="h-[110px] w-[110px] object-contain transition"
								/>
							)}
							<h1 className="text-white text-3xl font-bold mb-2">{data?.heading}</h1>
							<p className="text-white">{data?.description}</p>
						</div>
					</div>

					<div className="form-container relative w-full lg:w-[548px] md:mt-10 lg:my-14 z-0 p-4 lg:p-8 h-fit rounded-[20px] border border-white/20 bg-[#ffffff04] backdrop-blur-xl">
						{/* button + gradient divider */}
						<div className="flex items-center justify-center max-w-[893px] mx-auto mb-14">
							<div className="flex-1 flex items-center">
								<div className="w-full h-px bg-gradient-to-r from-transparent via-white to-white"></div>
								<div className="w-2 h-2 bg-white rounded-full flex-shrink-0"></div>
							</div>

							<div className="mx-[16px]">
								<div className="p-[1px] rounded-full bg-gradient-to-r from-[#F9DAC3] via-[#FE4D3A] to-[#7908FB] hover:shadow-lg transition-all duration-300">
									<button className="bg-black text-white px-[12px] md:px-[20px] py-[8px] rounded-full font-normal text-[12px] md:text-sm hover:bg-gradient-to-r from-[#F9DAC3] via-[#FE4D3A] to-[#7908FB] transition-all duration-300 ease-in-out transform hover:scale-105 focus:outline-none w-full">
										Book a demo to see Our AI Agent in action
									</button>
								</div>
							</div>

							<div className="flex-1 flex items-center">
								<div className="w-2 h-2 bg-white rounded-full flex-shrink-0"></div>
								<div className="w-full h-px bg-gradient-to-l from-transparent via-white to-white"></div>
							</div>
						</div>

						<ContactForm />
					</div>
				</div>
			</div>
		</section>
	);
};

export default VoiceAgentBannerSection;
