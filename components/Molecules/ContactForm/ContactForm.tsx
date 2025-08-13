"use client";
import AnimatedButton from "@/components/Atoms/AnimatedButton/animatedButton";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Textarea } from "@/components/ui/textarea";
import { ContactFormDetails, useCreateContact } from "@/providers/contactForm";
import { validationSchema } from "@/validations/contact-form.validation";
import { ErrorMessage, Field, FieldProps, Form, Formik } from "formik";
import { useRouter } from "next/navigation";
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

export interface VoiceAgentBannerSectionData {
	heading: string;
	description: string;
}

const ContactForm = () => {
	const { mutate } = useCreateContact();
	const [status, setStatus] = useState<string>("");
	const router = useRouter();

	return (
		<Formik
			initialValues={initialValues}
			validationSchema={validationSchema}
			onSubmit={(values, { resetForm, setSubmitting }) => {
				mutate(values, {
					onSuccess: () => {
						setStatus("Your request has been submitted. We will be in touch soon!");
						resetForm();
						// Redirect to thank you page
						router.push("/thankyou");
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
						<AnimatedButton
							type="submit"
							variant="filled"
							disabled={isSubmitting}
							className={isSubmitting ? "opacity-60 cursor-not-allowed bg-gray-500 hover:bg-gray-500" : ""}
						>
							{isSubmitting ? "Submitting..." : "Submit"}
						</AnimatedButton>
					</div>

					{status && <p className="mt-3 text-center text-white">{status}</p>}
				</Form>
			)}
		</Formik>
	);
};

export default ContactForm;
