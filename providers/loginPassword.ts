import { frontendAxios } from "@/config/axios";
import { getApiErrorMessage } from "@/lib/apiError";
import { fetchCSRFToken } from "@/lib/csrf";
import { sanitizeString } from "@/lib/inputSecurity";
import { getExistingPasswordValidationError } from "@/validations/password.validation";
import { useMutation } from "@tanstack/react-query";
import axios, { AxiosInstance } from "axios";

export interface LoginPasswordRequest {
	email: string;
	password: string;
}

export interface LoginPasswordResponse {
	success: boolean;
	message?: string;
	expiresIn?: number;
	verificationRequired?: boolean;
}

export const loginWithPassword = async (
	axiosInstance: AxiosInstance,
	requestData: LoginPasswordRequest,
): Promise<LoginPasswordResponse> => {
	const email = sanitizeString(requestData.email).toLowerCase();
	if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
		throw new Error("Invalid email format");
	}

	const passwordError = getExistingPasswordValidationError(requestData.password);
	if (passwordError) {
		throw new Error(passwordError);
	}

	try {
		const { csrfToken } = await fetchCSRFToken();
		const response = await axiosInstance.post(
			"/auth/login-password",
			{ email, password: requestData.password },
			{ headers: { "x-csrf-token": csrfToken } },
		);
		return response.data;
	} catch (error) {
		if (axios.isAxiosError(error)) {
			throw error;
		}
		throw new Error(getApiErrorMessage(error, "Unable to log in"));
	}
};

export const useLoginPassword = () => {
	return useMutation({
		mutationFn: (data: LoginPasswordRequest) => loginWithPassword(frontendAxios, data),
	});
};
