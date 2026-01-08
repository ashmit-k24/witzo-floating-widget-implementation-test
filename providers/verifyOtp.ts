import { frontendAxios } from "@/config/axios";
import { VerifyOtpRequest, VerifyOtpResponse } from "@/types/auth";
import { useMutation, useQueryClient } from "@tanstack/react-query";
import { AxiosError } from "axios";

/**
 * Call the verify OTP endpoint
 */
export const verifyOtp = async (requestData: VerifyOtpRequest): Promise<VerifyOtpResponse> => {
	try {
		const response = await frontendAxios.post("/auth/verify", requestData);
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
