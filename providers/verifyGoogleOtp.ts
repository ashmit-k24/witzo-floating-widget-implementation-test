import { frontendAxios } from "@/config/axios";
import { sanitizeString } from "@/lib/inputSecurity";
import { VerifyOtpResponse } from "@/types/auth";
import { useMutation, useQueryClient } from "@tanstack/react-query";
import { AxiosError } from "axios";

export interface VerifyGoogleOtpRequest {
	code: string;
	pendingToken?: string;
}

export const verifyGoogleOtp = async (requestData: VerifyGoogleOtpRequest): Promise<VerifyOtpResponse> => {
	try {
		const code = sanitizeString(requestData.code);
		const pendingToken = requestData.pendingToken ? sanitizeString(requestData.pendingToken) : undefined;
		if (!/^\d{6}$/.test(code)) {
			throw new Error("Verification code must be 6 digits");
		}
		const response = await frontendAxios.post("/auth/google/verify", {
			code,
			...(pendingToken ? { pendingToken } : {}),
		});
		return response.data;
	} catch (error) {
		console.error("Error while verifying Google OTP:", error);
		throw error;
	}
};

export const useVerifyGoogleOtp = () => {
	const queryClient = useQueryClient();
	return useMutation<VerifyOtpResponse, AxiosError<{ message: string }>, VerifyGoogleOtpRequest>({
		mutationFn: (data) => verifyGoogleOtp(data),
		onSuccess: () => {
			queryClient.invalidateQueries({
				queryKey: ["user"],
			});
		},
	});
};
