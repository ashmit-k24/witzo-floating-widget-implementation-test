import * as Yup from "yup";

export const validationSchema = Yup.object().shape({
	firstName: Yup.string().required("First name is required"),
	lastName: Yup.string().required("Last name is required"),
	email: Yup.string().email("Invalid email address").required("Email is required"),
	phone: Yup.string().required("Phone number is required"),
	industry: Yup.string().required("Industry is required"),
	message: Yup.string().required("Message is requireds"),
});
