import { frontendAxios } from "@/config/axios";
import { fetchCSRFToken } from "@/lib/csrf";
import { sanitizeString } from "@/lib/inputSecurity";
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
	const { csrfToken } = await fetchCSRFToken();
	const response = await axiosInstance.post(
		"/auth/register",
		{ email, password: requestData.password },
		{ headers: { "x-csrf-token": csrfToken } },
	);
	return response.data;
};

export const useRegister = () => {
	return useMutation({
		mutationFn: (data: RegisterRequest) => registerWithPassword(frontendAxios, data),
	});
};
