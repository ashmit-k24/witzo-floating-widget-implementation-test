"use client";
import AnimatedButton from "@/components/Atoms/AnimatedButton/animatedButton";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { useCreateContact } from "@/providers/contactForm";
import { sidebarValidationSchema } from "@/validations/sidebar-contact-form.validation";
import { ErrorMessage, Field, Form, Formik } from "formik";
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

const SideBarForm = () => {
	const { mutate } = useCreateContact();

	const [status, setStatus] = useState<string>("");

	return (
		<Formik
			initialValues={initialValues}
			validationSchema={sidebarValidationSchema}
			onSubmit={(values, { resetForm, setSubmitting }) => {
				// Only send the fields this form collects
				const payload = {
					fullName: values.fullName.trim(),
					email: values.email.trim(),
					phone: values.phone.trim(),
					message: values.message.trim(),
				};

				// eslint-disable-next-line @typescript-eslint/no-explicit-any
				mutate(payload as any, {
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
			{({ isSubmitting, setFieldValue }) => (
				<Form>
					{/* First Name */}
					<div className="form-group flex gap-3 mb-[20px]">
						<div className="w-full">
							<Label className="text-white/80 mb-3">Name</Label>
							<Field
								name="fullName"
								as={Input}
								placeholder="Name"
								onChange={(e: React.ChangeEvent<HTMLInputElement>) => {
									const value = e.target.value.replace(/[0-9]/g, "");
									setFieldValue("fullName", value);
								}}
								className="py-6 px-3.5 bg-white/5 text-[15px] text-white placeholder:text-white/70 border border-white/20"
							/>
							<ErrorMessage name="Name" component="div" className="text-red-500 mt-1 text-sm" />
						</div>
					</div>

					{/* Email & Phone */}
					<div className="form-group flex gap-3 mb-[20px]">
						<div className="w-1/2">
							<Label className="text-white/80 mb-3">Email</Label>
							<Field
								name="email"
								type="email"
								as={Input}
								placeholder=""
								className="py-6 px-3.5 bg-white/5 text-[15px] text-white placeholder:text-white/70 border border-white/20"
							/>
							<ErrorMessage name="email" component="div" className="text-red-500 mt-1 text-sm" />
						</div>
						<div className="w-1/2">
							<Label className="text-white/80 mb-3">Phone</Label>
							<Field
								name="phone"
								type="tel" // changed to tel so it stays as string
								as={Input}
								placeholder=""
								onChange={(e: React.ChangeEvent<HTMLInputElement>) => {
									const value = e.target.value.replace(/[^0-9+]/g, "");
									setFieldValue("phone", value);
								}}
								className="py-6 px-3.5 bg-white/5 text-[15px] text-white placeholder:text-white/70 border border-white/20"
							/>
							<ErrorMessage name="phone" component="div" className="text-red-500 mt-1 text-sm" />
						</div>
					</div>

					{/* Message */}
					<div className="form-group mb-4">
						<Label className="text-white/80 mb-3">Message</Label>
						<Field
							name="message"
							as={Textarea}
							placeholder=""
							className="w-full h-[103px] py-6 px-3.5 bg-white/5 text-white placeholder:text-white/70 border border-white/20"
						/>
						<ErrorMessage name="message" component="div" className="text-red-500 mt-1 text-sm" />
					</div>

					{/* Submit */}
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

					{/* Status */}
					{status && <p className="mt-3 text-center text-white">{status}</p>}
				</Form>
			)}
		</Formik>
	);
};

export default SideBarForm;
