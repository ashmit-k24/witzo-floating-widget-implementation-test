"use client";
import AnimatedButton from "@/components/Atoms/AnimatedButton/animatedButton";
import { Input } from "@/components/ui/input";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Textarea } from "@/components/ui/textarea";
import { ContactFormDetails, useCreateContact } from "@/providers/contactForm";
import { validationSchema } from "@/validations/contact-form.validation";
import { ErrorMessage, Field, FieldProps, Form, Formik } from "formik";
import { useState } from "react";

import ChatAgent from "../../../public/assets/json/Agent-chat.json";
import Lottie from "react-lottie-player";
import { Label } from "@/components/ui/label";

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
	description: string;
}

interface VoiceAgentBannerSectionProps {
	data: VoiceAgentBannerSectionData;
}

const VoiceAgentBannerSection: React.FC<VoiceAgentBannerSectionProps> = ({ data }) => {
	const { mutate } = useCreateContact();
	const [status, setStatus] = useState<string>("");

	return (
		<section className="VoiceAgentBannerSection sec-padding relative z-20">
			<div className="container">
				<div className="flex  flex-wrap lg:flex-nowrap gap-10 lg:gap-16">
					<div className="w-full lg:w-7/12">
						<div className="content pt-10 md:pt-10 lg:pt-16">
							<Lottie
								loop
								animationData={ChatAgent}
								play
								className="h-[121px] w-[121px] object-contain py-4 md:p-4 transition"
							/>
							<h1 className="text-white text-3xl font-bold mb-2 ">{data?.heading}</h1>
							<p className="text-white">{data?.description}</p>
						</div>
					</div>

					<div className="form-container relative w-full lg:w-[548px] md:mt-10 lg:my-14 z-0 p-4 lg:p-8  h-fit rounded-[20px] border border-white/20 bg-[#ffffff04] backdrop-blur-xl">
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

						<Formik
							initialValues={initialValues}
							validationSchema={validationSchema}
							onSubmit={(values, { resetForm, setSubmitting }) => {
								mutate(values, {
									onSuccess: () => {
										setStatus("Your request has been submitted. We will be in touch soon!");
										resetForm();
									},
									onError: (error: Error) => {
										setStatus(error.message || "Something went wrong. Please try again later.");
									},
									onSettled: () => {
										setSubmitting(false);
									},
								});
							}}
						>
							{({ isSubmitting }: { isSubmitting: boolean }) => (
								<Form>
									<div className="form-group flex gap-3 mb-[20px]">
										<div className="w-1/2">
											<Label htmlFor="" className="text-white/80 mb-3">
												First Name
											</Label>
											<Field
												name="firstName"
												as={Input}
												placeholder="First Name"
												className="py-6 px-3.5 bg-white/5 text-[15px] text-white placeholder:text-white/70 border border-white/20"
											/>
											<ErrorMessage name="firstName" component="div" className="text-red-500 mt-1 text-sm" />
										</div>
										<div className="w-1/2">
											<Label htmlFor="" className="text-white/80 mb-3">
												Last Name
											</Label>
											<Field
												name="lastName"
												as={Input}
												placeholder="Last Name"
												className="py-6 px-3.5 bg-white/5 text-[15px] text-white placeholder:text-white/70 border border-white/20"
											/>
											<ErrorMessage name="lastName" component="div" className="text-red-500 mt-1 text-sm" />
										</div>
									</div>

									<div className="form-group flex gap-3 mb-[20px]">
										<div className="w-1/2">
											<Label htmlFor="" className="text-white/80 mb-3">
												Email
											</Label>
											<Field
												name="email"
												type="email"
												as={Input}
												placeholder="email"
												className="py-6 px-3.5 bg-white/5 text-[15px] text-white placeholder:text-white/70 border border-white/20"
											/>
											<ErrorMessage name="email" component="div" className="text-red-500 mt-1 text-sm" />
										</div>
										<div className="w-1/2">
											<Label htmlFor="" className="text-white/80 mb-3">
												Phone
											</Label>
											<Field
												name="phone"
												type="tel"
												as={Input}
												placeholder="+91 9876543210"
												className="py-6 px-3.5 bg-white/5 text-[15px] text-white placeholder:text-white/70 border border-white/20"
											/>
											<ErrorMessage name="phone" component="div" className="text-red-500 mt-1 text-sm" />
										</div>
									</div>

									<div className="form-group mb-[20px]">
										<Label htmlFor="" className="text-white/80 mb-3">
											Choose an industry
										</Label>
										<Field name="industry">
											{({ field, form }: FieldProps<FormValues>) => (
												<Select
													value={field.value as unknown as string}
													onValueChange={(value) => form.setFieldValue(field.name, value)}
												>
													<SelectTrigger
														id="industry"
														className="w-full py-6 px-3.5 bg-white/5 text-white placeholder:text-white/70 border border-white/20"
													>
														<SelectValue placeholder="Choose an industry" />
													</SelectTrigger>
													<SelectContent>
														<SelectItem value="ecommerce">E-commerce</SelectItem>
														<SelectItem value="finance">Finance</SelectItem>
														<SelectItem value="education">Education</SelectItem>
														<SelectItem value="healthcare">Healthcare</SelectItem>
														<SelectItem value="real-estate">Real Estate</SelectItem>
													</SelectContent>
												</Select>
											)}
										</Field>
										<ErrorMessage name="industry" component="div" className="text-red-500 mt-1 text-sm" />
									</div>

									<div className="form-group mb-4">
										<Label htmlFor="" className="text-white/80 mb-3">
											Message
										</Label>
										<Field
											name="message"
											as={Textarea}
											placeholder="Message"
											className="w-full h-[103px] py-6 px-3.5 bg-white/5 text-white placeholder:text-white/70 border border-white/20"
										/>
										<ErrorMessage name="message" component="div" className="text-red-500 mt-1 text-sm" />
									</div>

									<div className="flex justify-center mt-7">
										<AnimatedButton type="submit" variant="filled" disabled={isSubmitting}>
											Submit
										</AnimatedButton>
									</div>

									{status && <p className="mt-3 text-center text-white">{status}</p>}
								</Form>
							)}
						</Formik>
					</div>
				</div>
			</div>
		</section>
	);
};

export default VoiceAgentBannerSection;
