import { frontendAxios } from "@/config/axios";
import { fetchCSRFToken } from "@/lib/csrf";
import { sanitizeString } from "@/lib/inputSecurity";
import { VerifyOtpRequest, VerifyOtpResponse } from "@/types/auth";
import { useMutation, useQueryClient } from "@tanstack/react-query";
import { AxiosError } from "axios";

/**
 * Call the verify OTP endpoint
 */
export const verifyOtp = async (requestData: VerifyOtpRequest): Promise<VerifyOtpResponse> => {
	try {
		const email = sanitizeString(requestData.email).toLowerCase();
		const code = sanitizeString(requestData.code);
		if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
			throw new Error("Invalid email format");
		}
		if (!/^\d{6}$/.test(code)) {
			throw new Error("Verification code must be 6 digits");
		}
		const { csrfToken } = await fetchCSRFToken();
		const response = await frontendAxios.post(
			"/auth/verify",
			{ email, code },
			{
				headers: {
					"x-csrf-token": csrfToken,
				},
			},
		);
		return response.data;
	} catch (error) {
		console.error("Error while verifying OTP:", error);
		throw error;
	}
};

/**
 * Mutation hook for verifying OTP
 */
export const useVerifyOtp = () => {
	const queryClient = useQueryClient();
	return useMutation<VerifyOtpResponse, AxiosError<{ message: string }>, VerifyOtpRequest>({
		mutationFn: (data) => verifyOtp(data),
		onSuccess: (data) => {
			// Invalidate user queries or other auth-related data if needed
			queryClient.invalidateQueries({ queryKey: ["user"] });
		},
	});
};
