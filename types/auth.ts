export interface User {
	id: string;
	email: string;
	isVerified: boolean;
	name?: string;
	role?: string;
}

export interface VerifyOtpRequest {
	email: string;
	code: string;
}

export interface VerifyOtpResponse {
	success: boolean;
	message: string;
	user?: User;
	access_token?: string; // Sometimes returned in body, though usually cookie
	expiresIn?: number; // Token expiry time in seconds
}

export interface RefreshTokenResponse {
	success: boolean;
	message: string;
	access_token?: string;
	expiresIn?: number; // Token expiry time in seconds
}
