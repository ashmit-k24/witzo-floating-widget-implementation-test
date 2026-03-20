import { frontendAxios } from "@/config/axios";
import { fetchCSRFToken } from "@/lib/csrf";
import { sanitizeString } from "@/lib/inputSecurity";
import { useMutation } from "@tanstack/react-query";

export interface ResetPasswordRequest {
	token: string;
	password: string;
}

export interface ResetPasswordResponse {
	success: boolean;
	message: string;
}

export const resetPassword = async (requestData: ResetPasswordRequest): Promise<ResetPasswordResponse> => {
	const token = sanitizeString(requestData.token);
	if (!/^[a-f0-9]{64}$/i.test(token)) {
		throw new Error("Reset link is invalid");
	}

	if (requestData.password.length < 8) {
		throw new Error("Password must be at least 8 characters");
	}

	const { csrfToken } = await fetchCSRFToken();
	const response = await frontendAxios.post(
		"/auth/reset-password",
		{
			token,
			password: requestData.password,
		},
		{
			headers: {
				"x-csrf-token": csrfToken,
			},
		},
	);

	return response.data;
};

export const useResetPassword = () => {
	return useMutation({
		mutationFn: resetPassword,
	});
};
