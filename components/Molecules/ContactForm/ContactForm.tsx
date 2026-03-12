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

const ContactForm = () => {
	const { mutateAsync, isPending } = useCreateContact(); // use mutateAsync
	const [status, setStatus] = useState<string>("");
	const router = useRouter();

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
			{({ isSubmitting, errors, touched, setFieldValue }) => (
				<Form noValidate>
					<div className="form-group flex gap-3 mb-[20px]">
						<div className="w-full">
							<Label htmlFor="fullName" className="text-white/80 mb-3">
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
									"py-6 px-3.5 bg-white/5 text-[15px] text-white placeholder:text-white/70 border border-white/20 transition-colors",
									errors.fullName && touched.fullName
										? "border-red-500/50 focus-visible:border-red-500 focus-visible:ring-red-500/20"
										: "focus-visible:border-white/40",
								)}
							/>
							<ErrorMessage name="fullName" component="div" className="text-red-500 mt-1 text-sm" />
						</div>
					</div>

					<div className="form-group flex gap-3 mb-[20px]">
						<div className="w-1/2">
							<Label htmlFor="email" className="text-white/80 mb-3">
								Email *
							</Label>
							<Field
								id="email"
								name="email"
								type="email"
								as={Input}
								className={cn(
									"py-6 px-3.5 bg-white/5 text-[15px] text-white placeholder:text-white/70 border border-white/20 transition-colors",
									errors.email && touched.email
										? "border-red-500/50 focus-visible:border-red-500 focus-visible:ring-red-500/20"
										: "focus-visible:border-white/40",
								)}
							/>
							<ErrorMessage name="email" component="div" className="text-red-500 mt-1 text-sm" />
						</div>
						<div className="w-1/2">
							<Label htmlFor="phone" className="text-white/80 mb-3">
								Phone *
							</Label>
							<Field
								id="phone"
								name="phone"
								type="tel"
								as={Input}
								onChange={(e: React.ChangeEvent<HTMLInputElement>) => {
									const value = e.target.value.replace(/[^0-9+]/g, "");
									setFieldValue("phone", value);
								}}
								className={cn(
									"py-6 px-3.5 bg-white/5 text-[15px] text-white placeholder:text-white/70 border border-white/20 transition-colors",
									errors.phone && touched.phone
										? "border-red-500/50 focus-visible:border-red-500 focus-visible:ring-red-500/20"
										: "focus-visible:border-white/40",
								)}
							/>
							<ErrorMessage name="phone" component="div" className="text-red-500 mt-1 text-sm" />
						</div>
					</div>

					<div className="form-group mb-4">
						<Label htmlFor="message" className="text-white/80 mb-3">
							Message *
						</Label>
						<Field
							id="message"
							name="message"
							as={Textarea}
							className={cn(
								"w-full h-[103px] py-6 px-3.5 bg-white/5 text-white placeholder:text-white/70 border border-white/20 transition-colors",
								errors.message && touched.message
									? "border-red-500/50 focus-visible:border-red-500 focus-visible:ring-red-500/20"
									: "focus-visible:border-white/40",
							)}
						/>
						<ErrorMessage name="message" component="div" className="text-red-500 mt-1 text-sm" />
					</div>

					<div className="flex justify-center mt-7">
						<Button
							type="submit"
							variant="premium"
							size="premium"
							disabled={isSubmitting || isPending}
							className={
								isSubmitting || isPending
									? "!opacity-100 !pointer-events-auto !cursor-not-allowed bg-gray-500 hover:bg-gray-500"
									: "font-medium !opacity-100 !pointer-events-auto !cursor-not-allowed"
							}
						>
							{isSubmitting || isPending ? "Submitting..." : "Submit"}
						</Button>
					</div>

					{status && <p className="mt-3 text-center text-white">{status}</p>}
				</Form>
			)}
		</Formik>
	);
};

export default ContactForm;
