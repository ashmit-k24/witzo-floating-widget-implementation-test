import * as Yup from "yup";

const PHONE_REGEX = /^[0-9]{7,30}$/;

export const profileValidationSchema = Yup.object({
	full_name: Yup.string()
		.trim()
		.min(2, "Full name must be at least 2 characters")
		.max(150, "Full name must be at most 150 characters")
		.required("Full name is required"),
	company_name: Yup.string()
		.trim()
		.min(2, "Company name must be at least 2 characters")
		.max(150, "Company name must be at most 150 characters")
		.required("Company name is required"),
	phone_number: Yup.string()
		.trim()
		.matches(PHONE_REGEX, "Phone number must contain only digits (7-30)")
		.required("Phone number is required"),
	country: Yup.string()
		.trim()
		.min(2, "Country must be at least 2 characters")
		.max(100, "Country must be at most 100 characters")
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
		.required("Industry is required"),
	company_website: Yup.string()
		.trim()
		.required("Company website is required")
		.test("company-website", "Company website must be a valid URL", (value) => {
			if (!value) return false;
			const normalized = /^https?:\/\//i.test(value) ? value : `https://${value}`;
			try {
				const url = new URL(normalized);
				return url.protocol === "http:" || url.protocol === "https:";
			} catch {
				return false;
			}
		}),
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
