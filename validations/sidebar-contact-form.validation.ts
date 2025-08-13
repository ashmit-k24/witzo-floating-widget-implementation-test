import * as Yup from "yup";

export const sidebarValidationSchema = Yup.object({
	firstName: Yup.string().trim().required("First name is required"),
	email: Yup.string().trim().email("Invalid email").required("Email is required"),
	phone: Yup.string().trim().required("Phone number is required"),
	message: Yup.string().trim().required("Message is required"),
});
