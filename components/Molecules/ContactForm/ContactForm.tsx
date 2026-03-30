"use client";
import AnimatedButton from "@/components/Atoms/AnimatedButton/animatedButton";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { useCreateContact } from "@/providers/contactForm";
import { sidebarValidationSchema } from "@/validations/sidebar-contact-form.validation";
import { ErrorMessage, Field, Form, Formik } from "formik";
import { cn } from "@/lib/utils";
import { useRouter } from "next/navigation";
import { useState } from "react";
import PhoneInput from "react-country-phone-input";
import "react-country-phone-input/lib/style.css";

interface FormValues {
	fullName: string;
	email: string;
	phone: string;
	message: string;
}

const initialValues: FormValues = {
	fullName: "",
	email: "",
	phone: "",
	message: "",
};

interface ContactFormProps {
	variant?: "light" | "dark";
}

const ContactForm = ({ variant = "dark" }: ContactFormProps) => {
	const { mutateAsync, isPending } = useCreateContact(); // use mutateAsync
	const [status, setStatus] = useState<string>("");
	const router = useRouter();

	const isLight = variant === "light";

	return (
		<Formik
			initialValues={initialValues}
			validationSchema={sidebarValidationSchema}
			validateOnBlur
			validateOnChange={true}
			onSubmit={async (values, helpers) => {
				setStatus("");
				try {
					await mutateAsync(values);
					// optional: show a brief success message
					// setStatus("Your request has been submitted. We will be in touch soon!");
					router.push("/thankyou");
				} catch (err: unknown) {
					if (err instanceof Error) {
						setStatus(err.message);
					} else {
						setStatus("Something went wrong. Please try again later.");
					}
				} finally {
					helpers.setSubmitting(false);
				}
			}}
		>
			{({ isSubmitting, errors, touched, setFieldValue, values }) => (
				<Form noValidate>
					<div className="form-group flex flex-col gap-2 mb-[20px]">
						<Label htmlFor="fullName" className={cn("text-sm font-medium", isLight ? "text-black" : "text-white/80")}>
							Full Name *
						</Label>
						<Field
							id="fullName"
							name="fullName"
							type="text"
							as={Input}
							onChange={(e: React.ChangeEvent<HTMLInputElement>) => {
								const value = e.target.value.replace(/[0-9]/g, "");
								setFieldValue("fullName", value);
							}}
							className={cn(
								"py-6 px-3.5 text-[15px] transition-colors",
								isLight
									? "bg-[#F9FAFB] text-[#111827] placeholder:text-[#9CA3AF] border-[#E5E7EB] focus-visible:border-[#D1D5DB] focus-visible:ring-[#F3F4F6]"
									: "bg-white/5 text-white placeholder:text-white/70 border-white/20 focus-visible:border-white/40",
								errors.fullName && touched.fullName
									? "border-red-500/50 focus-visible:border-red-500 focus-visible:ring-red-500/20"
									: "",
							)}
						/>
						<ErrorMessage name="fullName" component="div" className="text-red-500 text-sm" />
					</div>

					<div className="form-group flex flex-col md:flex-row gap-5 mb-[20px]">
						<div className="w-full md:w-1/2 flex flex-col gap-2">
							<Label htmlFor="email" className={cn("text-sm font-medium", isLight ? "text-black" : "text-white/80")}>
								Work Email *
							</Label>
							<Field
								id="email"
								name="email"
								type="email"
								as={Input}
								className={cn(
									"py-6 px-3.5 text-[15px] transition-colors",
									isLight
										? "bg-[#F9FAFB] text-[#111827] placeholder:text-[#9CA3AF] border-[#E5E7EB] focus-visible:border-[#D1D5DB] focus-visible:ring-[#F3F4F6]"
										: "bg-white/5 text-white placeholder:text-white/70 border-white/20 focus-visible:border-white/40",
									errors.email && touched.email
										? "border-red-500/50 focus-visible:border-red-500 focus-visible:ring-red-500/20"
										: "",
								)}
							/>
							<ErrorMessage name="email" component="div" className="text-red-500 text-sm" />
						</div>
						<div className="w-full md:w-1/2 flex flex-col gap-2">
							<Label htmlFor="phone" className={cn("text-sm font-medium", isLight ? "text-black" : "text-white/80")}>
								Phone *
							</Label>
							<div className="relative">
								<PhoneInput
									country={"in"}
									value={values.phone}
									onChange={(phone) => setFieldValue("phone", phone)}
									containerClass={cn(
										"!w-full !rounded-md transition-colors",
										isLight ? "light-phone-input" : "dark-phone-input",
									)}
									inputClass={cn(
										"!w-full !h-[50px] !text-[15px] !pl-12 !border !rounded-md !transition-colors",
										isLight
											? "!bg-[#F9FAFB] !text-[#111827] !border-[#E5E7EB] focus:!border-[#D1D5DB]"
											: "!bg-white/5 !text-white !border-white/20 focus:!border-white/40",
										errors.phone && touched.phone ? "!border-red-500/50" : "",
									)}
									buttonClass={cn(
										"!bg-transparent !border-0 !rounded-l-md hover:!bg-white/5",
										isLight ? "hover:!bg-black/5" : "hover:!bg-white/5",
									)}
									dropdownClass={cn(
										"!bg-[#111827] !text-white !border-white/10 lenis-prevent",
										isLight ? "!bg-white !text-black !border-gray-200" : "",
									)}
									searchClass={cn("!bg-[#1f2937] !text-white", isLight ? "!bg-gray-50 !text-black" : "")}
								/>
							</div>
							<ErrorMessage name="phone" component="div" className="text-red-500 text-sm" />
						</div>
					</div>

					<div className="form-group mb-4 flex flex-col gap-2">
						<Label htmlFor="message" className={cn("text-sm font-medium", isLight ? "text-black" : "text-white/80")}>
							Tell us what you need *
						</Label>
						<Field
							id="message"
							name="message"
							as={Textarea}
							className={cn(
								"w-full h-[120px] py-4 px-3.5 text-[15px] transition-colors resize-none",
								isLight
									? "bg-[#F9FAFB] text-[#111827] placeholder:text-[#9CA3AF] border-[#E5E7EB] focus-visible:border-[#D1D5DB] focus-visible:ring-[#F3F4F6]"
									: "bg-white/5 text-white placeholder:text-white/70 border-white/20 focus-visible:border-white/40",
								errors.message && touched.message
									? "border-red-500/50 focus-visible:border-red-500 focus-visible:ring-red-500/20"
									: "",
							)}
						/>
						<ErrorMessage name="message" component="div" className="text-red-500 text-sm" />
					</div>

					<div className="flex justify-center mt-8">
						<Button
							type="submit"
							variant="premium"
							size="premium"
							disabled={isSubmitting || isPending}
							className={cn(
								"font-medium w-full md:w-auto px-8 h-12 rounded-full transition-all duration-300",
								isSubmitting || isPending
									? "opacity-70 cursor-not-allowed bg-gray-500 hover:bg-gray-500"
									: "bg-brand-gradient text-white hover:shadow-lg active:scale-[0.98]",
							)}
						>
							{isSubmitting || isPending ? (
								<div className="flex items-center gap-2">
									<div className="h-4 w-4 animate-spin rounded-full border-2 border-white border-t-transparent" />
									<span>Sending...</span>
								</div>
							) : (
								"Send Message"
							)}
						</Button>
					</div>

					{status && (
						<p className={cn("mt-4 text-center text-sm", isLight ? "text-red-500" : "text-white")}>{status}</p>
					)}
				</Form>
			)}
		</Formik>
	);
};

export default ContactForm;
