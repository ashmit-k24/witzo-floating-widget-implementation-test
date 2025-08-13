import { useMutation } from "@tanstack/react-query";
import axios from "axios";

// In providers/contactForm.ts
const createSidebarContact = async (formData: { firstName: string; email: string; phone: string; message: string }) => {
	const { data } = await axios.post("/api/sidebar-contact-form", formData);
	return data;
};

export const useCreateSidebarContact = () => {
	return useMutation({
		mutationFn: createSidebarContact,
	});
};
