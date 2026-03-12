import * as Yup from "yup";

const PHONE_REGEX = /^\+?[0-9]{7,15}$/;

export const profileValidationSchema = Yup.object({
	full_name: Yup.string()
		.trim()
		.min(2, "Full name must be at least 2 characters")
		.max(150, "Full name must be at most 150 characters")
		.matches(/^[^\d]*$/, "Full Name should not contain numbers")
		.required("Full name is required"),
	company_name: Yup.string()
		.trim()
		.min(2, "Company name must be at least 2 characters")
		.max(150, "Company name must be at most 150 characters")
		.matches(/^[^\d]*$/, "Company Name should not contain numbers")
		.required("Company name is required"),
	phone_number: Yup.string()
		.trim()
		.matches(PHONE_REGEX, "Phone number must contain only digits (7-15)")
		.required("Phone number is required"),
	country: Yup.string()
		.trim()
		.min(2, "Country must be at least 2 characters")
		.max(100, "Country must be at most 100 characters")
		.matches(/^[^\d]*$/, "Country should not contain numbers")
		.required("Country is required"),
	job_title: Yup.string()
		.trim()
		.min(2, "Job title must be at least 2 characters")
		.max(120, "Job title must be at most 120 characters")
		.required("Job title is required"),
	industry: Yup.string()
		.trim()
		.min(2, "Industry must be at least 2 characters")
		.max(120, "Industry must be at most 120 characters")
		.matches(/^[^\d]*$/, "Industry should not contain numbers")
		.required("Industry is required"),
	company_website: Yup.string()
		.trim()
		.matches(/^(https?:\/\/)?([\da-z.-]+)\.([a-z.]{2,6})([/\w .-]*)*\/?$/, "Company website must be a valid URL")
		.required("Company website is required"),
});

export type ProfileFormValues = {
	full_name: string;
	company_name: string;
	phone_number: string;
	country: string;
	job_title: string;
	industry: string;
	company_website: string;
};
