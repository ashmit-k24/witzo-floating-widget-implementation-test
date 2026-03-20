import { frontendAxios } from "@/config/axios";
import { getApiErrorMessage } from "@/lib/apiError";
import { fetchCSRFToken } from "@/lib/csrf";
import { User } from "@/types/auth";
import {
	getExistingPasswordValidationError,
	getStrongPasswordValidationError,
} from "@/validations/password.validation";
import { ProfileFormValues } from "@/validations/profile.validation";
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";

export interface SettingsResponse {
	success: boolean;
	message?: string;
	user: User;
}

export interface ChangePasswordRequest {
	currentPassword?: string;
	newPassword: string;
}

export interface ChangePasswordResponse {
	success: boolean;
	message: string;
	hasPassword: boolean;
}

async function fetchSettings(): Promise<SettingsResponse> {
	const response = await frontendAxios.get<SettingsResponse>("/auth/settings");

	if (response.status !== 200 || !response.data?.user) {
		throw new Error(response.data?.message || "Failed to fetch settings");
	}

	return response.data;
}

async function updateSettings(payload: ProfileFormValues): Promise<SettingsResponse> {
	const { csrfToken } = await fetchCSRFToken();
	const response = await frontendAxios.put<SettingsResponse>("/auth/settings", payload, {
		headers: {
			"x-csrf-token": csrfToken,
		},
	});

	if (response.status !== 200 || !response.data?.user) {
		throw new Error(response.data?.message || "Failed to update settings");
	}

	return response.data;
}

async function changePassword(payload: ChangePasswordRequest): Promise<ChangePasswordResponse> {
	if (payload.currentPassword) {
		const currentPasswordError = getExistingPasswordValidationError(payload.currentPassword);
		if (currentPasswordError) {
			throw new Error(currentPasswordError);
		}
	}

	const newPasswordError = getStrongPasswordValidationError(payload.newPassword);
	if (newPasswordError) {
		throw new Error(newPasswordError);
	}

	try {
		const { csrfToken } = await fetchCSRFToken();
		const requestBody = {
			currentPassword: payload.currentPassword || "",
			newPassword: payload.newPassword,
		};
		const response = await frontendAxios.put<ChangePasswordResponse>("/auth/settings/password", requestBody, {
			headers: {
				"x-csrf-token": csrfToken,
			},
		});

		if (response.status !== 200 || !response.data?.success) {
			throw new Error(response.data?.message || "Failed to update password");
		}

		return response.data;
	} catch (error) {
		throw new Error(getApiErrorMessage(error, "Failed to update password"));
	}
}

export function useSettings() {
	return useQuery({
		queryKey: ["auth-settings"],
		queryFn: fetchSettings,
	});
}

export function useUpdateSettings() {
	const queryClient = useQueryClient();

	return useMutation({
		mutationFn: updateSettings,
		onSuccess: () => {
			queryClient.invalidateQueries({ queryKey: ["auth-settings"] });
			queryClient.invalidateQueries({ queryKey: ["currentUser"] });
		},
	});
}

export function useChangePassword() {
	const queryClient = useQueryClient();

	return useMutation({
		mutationFn: changePassword,
		onSuccess: () => {
			queryClient.invalidateQueries({ queryKey: ["auth-settings"] });
			queryClient.invalidateQueries({ queryKey: ["currentUser"] });
		},
	});
}
