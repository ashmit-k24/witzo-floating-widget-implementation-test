import { frontendAxios } from "@/config/axios";
import { fetchCSRFToken } from "@/lib/csrf";
import { sanitizeString } from "@/lib/inputSecurity";
import { useMutation } from "@tanstack/react-query";

export interface ForgotPasswordRequest {
	email: string;
}

export interface ForgotPasswordResponse {
	success: boolean;
	message: string;
}

export const forgotPassword = async (requestData: ForgotPasswordRequest): Promise<ForgotPasswordResponse> => {
	const email = sanitizeString(requestData.email).toLowerCase();
	if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
		throw new Error("Invalid email format");
	}

	const { csrfToken } = await fetchCSRFToken();
	const response = await frontendAxios.post(
		"/auth/forgot-password",
		{ email },
		{
			headers: {
				"x-csrf-token": csrfToken,
			},
		},
	);

	return response.data;
};

export const useForgotPassword = () => {
	return useMutation({
		mutationFn: forgotPassword,
	});
};
