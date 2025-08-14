import { useMutation, useQueryClient } from "@tanstack/react-query";
import axios from "axios";

/**
 * Represents the details submitted through the contact form.
 *
 * @property firstName - The first name of the person submitting the form.
 * @property lastName - The last name of the person submitting the form.
 * @property email - The email address of the person submitting the form.
 * @property phone - The phone number of the person submitting the form.
 * @property industry - The industry of the person, must be one of: "ecommerce", "finance", "education", "healthcare", or "real-estate".
 * @property message - The message provided by the person submitting the form.
 */
export interface ContactFormDetails {
	firstName: string;
	lastName?: string;
	email: string;
	phone: string;
	industry?: "ecommerce" | "finance" | "education" | "healthcare" | "real-estate";
	message: string;
}

/**
 * Expected structure of the API response
 * @param success - Indicates if the contact form submission was successful.
 * @param message - Optional message returned from the API.
 */
export interface ContactFormDetailsResponse {
	success: boolean;
	message?: string;
}

/**
 * Sends the contact form data to the backend gateway.
 * Throws an error on non-2xx status codes or 429 rate-limits.
 */
const createContact = async (formData: ContactFormDetails): Promise<ContactFormDetailsResponse> => {
	try {
		const { data } = await axios.post<ContactFormDetailsResponse>("/api/contact-form", formData);
		return data;
	} catch (error) {
		if (axios.isAxiosError(error)) {
			if (error.response) {
				if (error.response.status === 429) {
					throw new Error("Too many requests. Please try again later.");
				}
				throw new Error(
					`Error creating Contact Form: ${error.response.status} - ${error.response.data?.message || "Unknown error"}`,
				);
			}
		}
		throw error;
	}
};

/**
 * React Query hook to create a new contact via the gateway.
 * Invalidates the "createEMandate" query on success.
 */
export const useCreateContact = () => {
	const queryClient = useQueryClient();
	return useMutation<ContactFormDetailsResponse, Error, ContactFormDetails>({
		mutationFn: createContact,
		onSuccess: () => {
			queryClient.invalidateQueries({ queryKey: ["createEMandate"] });
		},
	});
};
