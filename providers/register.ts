import { frontendAxios } from "@/config/axios";
import { getApiErrorMessage } from "@/lib/apiError";
import { fetchCSRFToken } from "@/lib/csrf";
import { sanitizeString } from "@/lib/inputSecurity";
import { getStrongPasswordValidationError } from "@/validations/password.validation";
import { useMutation } from "@tanstack/react-query";
import { AxiosInstance } from "axios";

export interface RegisterRequest {
	email: string;
	password: string;
}

export interface RegisterResponse {
	success: boolean;
	message?: string;
	expiresIn?: number;
}

export const registerWithPassword = async (
	axiosInstance: AxiosInstance,
	requestData: RegisterRequest,
): Promise<RegisterResponse> => {
	const email = sanitizeString(requestData.email).toLowerCase();
	if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
		throw new Error("Invalid email format");
	}

	const passwordError = getStrongPasswordValidationError(requestData.password);
	if (passwordError) {
		throw new Error(passwordError);
	}

	try {
		const { csrfToken } = await fetchCSRFToken();
		const response = await axiosInstance.post(
			"/auth/register",
			{ email, password: requestData.password },
			{ headers: { "x-csrf-token": csrfToken } },
		);
		return response.data;
	} catch (error) {
		throw new Error(getApiErrorMessage(error, "Unable to create account"));
	}
};

export const useRegister = () => {
	return useMutation({
		mutationFn: (data: RegisterRequest) => registerWithPassword(frontendAxios, data),
	});
};
