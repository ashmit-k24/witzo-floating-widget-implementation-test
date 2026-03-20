export interface User {
	id: string;
	email: string;
	isVerified: boolean;
	hasPassword?: boolean;
	plan_type?: "free" | "basic" | "standard" | "enterprise";
	sessionId?: number;
	loginCount?: number;
	fullName?: string | null;
	companyName?: string | null;
	phoneNumber?: string | null;
	country?: string | null;
	jobTitle?: string | null;
	industry?: string | null;
	companyWebsite?: string | null;
	profileCompleted?: boolean;
	requiresProfileCompletion?: boolean;
	profilePromptRequiredAt?: string | null;
	profileCompletedAt?: string | null;
	onboardingStep?: number;
	onboardingCompleted?: boolean;
	useDefaultSystemMessage?: boolean;
	systemMessageConfigured?: boolean;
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
