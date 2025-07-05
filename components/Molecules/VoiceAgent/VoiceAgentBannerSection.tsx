"use client";
import AnimatedButton from "@/components/Atoms/AnimatedButton/animatedButton";
import { Input } from "@/components/ui/input";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Textarea } from "@/components/ui/textarea";
import { ContactFormDetails, useCreateContact } from "@/providers/contactForm";
import { validationSchema } from "@/validations/contact-form.validation";
import { ErrorMessage, Field, FieldProps, Form, Formik } from "formik";
import { useState } from "react";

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

export default function VoiceAgentBannerSection() {
	const { mutate } = useCreateContact();
	const [status, setStatus] = useState<string>("");

	return (
		<section className="VoiceAgentBannerSection sec-padding relative z-20">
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

					<div className="form-container relative w-full lg:w-[548px] my-20 z-0 before:content-[''] before:absolute before:inset-[-2px] before:rounded-[20px] before:p-[2px] before:bg-gradient-to-br before:from-white/60 before:to-white/20 before:z-[1] before:mask before:[mask-composite:exclude] before:[-webkit-mask-composite:xor] before:[-webkit-mask:linear-gradient(#fff_0_0)_content-box,linear-gradient(#fff_0_0)] before:[mask:linear-gradient(#fff_0_0)_content-box,linear-gradient(#fff_0_0)]">
						<div className="relative z-10 w-full h-fit bg-black rounded-[20px] p-8">
							<Formik
								initialValues={initialValues}
								validationSchema={validationSchema}
								onSubmit={(values: any, { resetForm, setSubmitting }: any) => {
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
										<div className="form-group flex gap-3 mb-[30px]">
											<div className="w-1/2">
												<Field
													name="firstName"
													as={Input}
													placeholder="John"
													className="py-6 px-3.5 bg-white/5 text-[15px] placeholder:text-white/70 border border-white/20"
												/>
												<ErrorMessage name="firstName" component="div" className="text-red-500 mt-1 text-sm" />
											</div>
											<div className="w-1/2">
												<Field
													name="lastName"
													as={Input}
													placeholder="Doe"
													className="py-6 px-3.5 bg-white/5 text-[15px] placeholder:text-white/70 border border-white/20"
												/>
												<ErrorMessage name="lastName" component="div" className="text-red-500 mt-1 text-sm" />
											</div>
										</div>

										<div className="form-group flex gap-3 mb-[30px]">
											<div className="w-1/2">
												<Field
													name="email"
													type="email"
													as={Input}
													placeholder="john@company.com"
													className="py-6 px-3.5 bg-white/5 text-[15px] placeholder:text-white/70 border border-white/20"
												/>
												<ErrorMessage name="email" component="div" className="text-red-500 mt-1 text-sm" />
											</div>
											<div className="w-1/2">
												<Field
													name="phone"
													type="tel"
													as={Input}
													placeholder="+91 9876543210"
													className="py-6 px-3.5 bg-white/5 text-[15px] placeholder:text-white/70 border border-white/20"
												/>
												<ErrorMessage name="phone" component="div" className="text-red-500 mt-1 text-sm" />
											</div>
										</div>

										<div className="form-group mb-[30px]">
											<Field name="industry">
												{({ field, form }: FieldProps<FormValues>) => (
													<Select
														value={field.value as unknown as string}
														onValueChange={(value) => form.setFieldValue(field.name, value)}
													>
														<SelectTrigger
															id="industry"
															className="w-full py-6 px-3.5 bg-white/5 placeholder:text-white/70 border border-white/20"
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
											<Field
												name="message"
												as={Textarea}
												placeholder="Message"
												className="w-full h-[103px] py-6 px-3.5 bg-white/5 placeholder:text-white/70 border border-white/20"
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
			</div>
		</section>
	);
}
