"use client";
import ContactForm from "@/components/Molecules/ContactForm/ContactForm";
import ContactUsBanner from "@/components/Molecules/ContactUsBanner/ContactUsBanner";
import { Briefcase, Mail, Phone, Star } from "lucide-react";
import Link from "next/link";
import { useEffect, useState } from "react";

const ContactPage = () => {
	const [isVisible, setIsVisible] = useState(false);

	useEffect(() => {
		setIsVisible(true);
	}, []);

	const contactSections = [
		{
			icon: Briefcase,
			title: "Projects & collaborations",
			description: "Let's build something amazing together",
			phone: "+91 9353370081",
			email: "info@witzo.ai",
			gradient: "from-violet-500 to-purple-600",
			bgGradient: "from-violet-50 to-purple-50",
			hoverBg: "from-violet-100 to-purple-100",
			iconColor: "text-violet-600",
			delay: "delay-100",
		},
	];

	return (
		<div className="bg-gradient-to-br from-slate-50 via-white to-blue-50 relative overflow-hidden">
			<ContactUsBanner />
			{/* Main Content */}
			<div className="sec-padding relative z-10" id="contact-us-form">
				<div className=" flex flex-col lg:flex-row gap-10 container">
					<div className="w-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
						<div className="mb-10 md:mb-16">
							<h2 className="text-4xl md:text-5xl font-bold text-gray-800 mb-3">
								Get in{" "}
								<span className="bg-gradient-to-r from-purple-600 to-pink-600 bg-clip-text text-transparent">
									touch
								</span>
							</h2>
							<p className="text-xl text-content-body-text max-w-3xl mx-auto">
								Choose the best way to reach us based on your needs
							</p>
						</div>

						<div className="grid md:grid-cols-1 gap-8 max-w-4xl mx-auto">
							{contactSections.map((section, index) => (
								<div
									key={index}
									className={`group transform transition-all duration-700 hover:scale-105 ${
										section.delay
									} ${isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-10"}`}
								>
									<div
										className={`relative overflow-hidden rounded-3xl bg-gradient-to-r ${section.bgGradient} hover:${section.hoverBg} transition-all duration-500 shadow-lg hover:shadow-2xl border border-white/50`}
									>
										{/* Shine effect */}
										<div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/20 to-transparent -translate-x-full group-hover:translate-x-full transition-transform duration-1000" />

										<div className="relative p-8 flex flex-col space-x-6">
											<div className=" mb-6 md:mb-0">
												<div
													className={`w-16 h-16 bg-gradient-to-r ${section.gradient} rounded-2xl flex items-center justify-center group-hover:scale-105 group-hover:rotate-12 transition-all duration-500 shadow-lg`}
												>
													<section.icon className="w-8 h-8 text-white" />
												</div>
											</div>

											<div className="mt-5">
												<h3 className="text-2xl font-bold text-gray-800 mb-1 group-hover:text-gray-900 transition-colors">
													{section.title || ""}
												</h3>
												<p className="text-content-body-text mb-4 text-lg">{section.description || ""}</p>

												<div className="space-y-3">
													<div className="flex items-center space-x-3 group-hover:translate-x-2 transition-transform duration-300">
														<div
															className={`w-8 h-8 bg-gradient-to-r ${section.gradient} rounded-full flex items-center justify-center`}
														>
															<Phone className="w-4 h-4 text-white" />
														</div>
														<span className="text-content-body-text font-medium text-lg">
															<Link href={`tel:${section.phone}`}>{section.phone}</Link>
														</span>
													</div>
													<div className="flex items-center space-x-3 group-hover:translate-x-2 transition-transform duration-300 delay-100">
														<div
															className={`w-8 h-8 bg-gradient-to-r ${section.gradient} rounded-full flex items-center justify-center`}
														>
															<Mail className="w-4 h-4 text-white" />
														</div>
														<span className="text-content-body-text font-medium text-lg">
															<Link href={`mailto:${section.email}`}>{section.email}</Link>
														</span>
													</div>
												</div>
											</div>

											{/* <div className="flex-shrink-0">
												<ArrowRight
													className={`w-6 h-6 ${section.iconColor} opacity-0 group-hover:opacity-100 group-hover:translate-x-2 transition-all duration-300`}
												/>
											</div> */}
										</div>
									</div>
								</div>
							))}
						</div>

						{/* Call to Action */}
						<div className="text-center mt-20">
							<div className="inline-flex items-center justify-center p-1 rounded-full bg-gradient-to-r from-purple-600 to-pink-600 shadow-lg">
								<div className="flex items-center justify-center px-8 py-4 bg-white rounded-full">
									<Star className="w-5 h-5 text-yellow-500 mr-2" />
									<span className="text-lg font-semibold text-gray-800">Ready to start your project?</span>
									<Star className="w-5 h-5 text-yellow-500 ml-2" />
								</div>
							</div>
							<p className="text-gray-600 mt-4 text-lg">We typically respond within 24 hours</p>
						</div>
					</div>

					<div className="w-full p-10 bg-midnightBlue h-[75vh] rounded-3xl">
						<div className="flex items-center justify-center max-w-[893px] mx-auto mb-14">
							<div className="flex-1 flex items-center">
								<div className="w-full h-px bg-gradient-to-r from-transparent via-white to-white"></div>
								<div className="w-2 h-2 bg-white rounded-full flex-shrink-0"></div>
							</div>

							<div className="mx-[16px]">
								<div className="p-[1px] rounded-full bg-gradient-to-r from-[#F9DAC3] via-[#FE4D3A] to-[#7908FB] hover:shadow-lg transition-all duration-300">
									<button className="bg-black text-white px-[12px] md:px-[20px] py-[8px] rounded-full font-normal text-[12px] md:text-sm hover:bg-gradient-to-r from-[#F9DAC3] via-[#FE4D3A] to-[#7908FB] transition-all duration-300 ease-in-out transform hover:scale-105 focus:outline-none w-full">
										Book a demo to see our AI agent in action
									</button>
								</div>
							</div>

							<div className="flex-1 flex items-center">
								<div className="w-2 h-2 bg-white rounded-full flex-shrink-0"></div>
								<div className="w-full h-px bg-gradient-to-l from-transparent via-white to-white"></div>
							</div>
						</div>
						<div className="contact-form-container">
							<ContactForm />
						</div>
					</div>
				</div>
			</div>
		</div>
	);
};

export default ContactPage;
