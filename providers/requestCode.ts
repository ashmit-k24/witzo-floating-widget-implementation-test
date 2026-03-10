import { frontendAxios } from "@/config/axios";
import { fetchCSRFToken } from "@/lib/csrf";
import { sanitizeString } from "@/lib/inputSecurity";
import { useMutation, useQueryClient } from "@tanstack/react-query";
import { AxiosInstance } from "axios";

/**
 * Request payload for requesting a verification code
 * @property email - The email address to send the verification code to
 */
export interface RequestCodeRequest {
	email: string;
}

/**
 * Response from the request code API
 * @property success - Indicates if the request was successful
 * @property message - Optional message from the server
 */
export interface RequestCodeResponse {
	success: boolean;
	message?: string;
}

/**
 * Sends a request to generate and send a verification code to the provided email
 * @param axiosInstance - The axios instance to use for the request
 * @param requestData - The request payload containing the email
 * @returns The response from the server or null
 * @throws Error if the request fails
 */
export const createRequestCode = async (
	axiosInstance: AxiosInstance,
	requestData: RequestCodeRequest,
): Promise<RequestCodeResponse | null> => {
	try {
		const email = sanitizeString(requestData.email).toLowerCase();
		if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
			throw new Error("Invalid email format");
		}
		const { csrfToken } = await fetchCSRFToken();
		const response = await axiosInstance.post(
			"/auth/request-code",
			{ email },
			{
				headers: {
					"x-csrf-token": csrfToken,
				},
			},
		);
		return response.data || null;
	} catch (error) {
		console.error("Error while requesting verification code:", error);
		throw error;
	}
};

/**
 * React Query hook to request a verification code
 * Invalidates the "request-code" query on success
 */
export const useCreateRequestCode = () => {
	const queryClient = useQueryClient();
	return useMutation({
		mutationFn: (requestData: RequestCodeRequest) => createRequestCode(frontendAxios, requestData),
		onSuccess: () => {
			queryClient.invalidateQueries({
				queryKey: ["request-code"],
			});
		},
	});
};
