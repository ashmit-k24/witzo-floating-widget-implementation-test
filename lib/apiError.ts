import axios from "axios";

interface ApiErrorResponse {
	message?: string;
	errors?: string[];
}

export function getApiErrorMessage(error: unknown, fallbackMessage: string): string {
	if (axios.isAxiosError<ApiErrorResponse>(error)) {
		return error.response?.data?.errors?.[0] || error.response?.data?.message || error.message || fallbackMessage;
	}

	if (error instanceof Error && error.message) {
		return error.message;
	}

	return fallbackMessage;
}
