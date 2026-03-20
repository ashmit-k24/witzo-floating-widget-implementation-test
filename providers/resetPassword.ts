import { frontendAxios } from "@/config/axios";
import { getApiErrorMessage } from "@/lib/apiError";
import { fetchCSRFToken } from "@/lib/csrf";
import { sanitizeString } from "@/lib/inputSecurity";
import { getStrongPasswordValidationError } from "@/validations/password.validation";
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

	const passwordError = getStrongPasswordValidationError(requestData.password);
	if (passwordError) {
		throw new Error(passwordError);
	}

	try {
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
	} catch (error) {
		throw new Error(getApiErrorMessage(error, "Unable to reset password"));
	}
};

export const useResetPassword = () => {
	return useMutation({
		mutationFn: resetPassword,
	});
};
