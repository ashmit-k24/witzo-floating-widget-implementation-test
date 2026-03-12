import * as Yup from "yup";

const PHONE_REGEX = /^\+?[0-9]{7,15}$/;

export const sidebarValidationSchema = Yup.object({
	fullName: Yup.string()
		.trim()
		.min(2, "Full Name must be at least 2 characters")
		.max(100, "Full Name must be at most 100 characters")
		.matches(/^[^\d]*$/, "Full Name should not contain numbers")
		.required("Full Name is required"),
	email: Yup.string().trim().lowercase().email("Invalid email address").required("Email is required"),
	phone: Yup.string()
		.trim()
		.matches(PHONE_REGEX, "Phone number must contain only digits (7-15)")
		.required("Phone number is required"),
	message: Yup.string()
		.trim()
		.min(10, "Message must be at least 10 characters")
		.max(2000, "Message must be at most 2000 characters")
		.required("Message is required"),
});
