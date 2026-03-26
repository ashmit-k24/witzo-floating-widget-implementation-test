export const PASSWORD_MIN_LENGTH = 8;
export const PASSWORD_MAX_LENGTH = 256;

export const PASSWORD_POLICY_SUMMARY = `Use at least ${PASSWORD_MIN_LENGTH} characters with one uppercase letter, one lowercase letter, and one number.`;

export const LOGIN_PASSWORD_HELPER_TEXT = `Use at least ${PASSWORD_MIN_LENGTH} characters. New passwords also require one uppercase letter, one lowercase letter, and one number.`;

const PASSWORD_REQUIREMENTS = [
	{
		key: "length",
		label: `At least ${PASSWORD_MIN_LENGTH} characters`,
		test: (password: string) => password.length >= PASSWORD_MIN_LENGTH,
	},
	{
		key: "uppercase",
		label: "One uppercase letter",
		test: (password: string) => /[A-Z]/.test(password),
	},
	{
		key: "lowercase",
		label: "One lowercase letter",
		test: (password: string) => /[a-z]/.test(password),
	},
	{
		key: "number",
		label: "One number",
		test: (password: string) => /[0-9]/.test(password),
	},
] as const;

export interface PasswordRequirementState {
	key: (typeof PASSWORD_REQUIREMENTS)[number]["key"];
	label: string;
	met: boolean;
}

export function getPasswordRequirementStates(password: string): PasswordRequirementState[] {
	const value = typeof password === "string" ? password : "";

	return PASSWORD_REQUIREMENTS.map((requirement) => ({
		key: requirement.key,
		label: requirement.label,
		met: requirement.test(value),
	}));
}

export function isStrongPassword(password: string): boolean {
	return getPasswordRequirementStates(password).every((requirement) => requirement.met);
}

export function getStrongPasswordValidationError(password: string): string | null {
	const value = typeof password === "string" ? password : "";

	if (!value) {
		return "Password is required";
	}

	if (value.length > PASSWORD_MAX_LENGTH) {
		return `Password must be ${PASSWORD_MIN_LENGTH}-${PASSWORD_MAX_LENGTH} characters`;
	}

	if (!isStrongPassword(value)) {
		return `Password must be at least ${PASSWORD_MIN_LENGTH} characters and include an uppercase letter, a lowercase letter, and a number.`;
	}

	return null;
}

export function getExistingPasswordValidationError(password: string): string | null {
	const value = typeof password === "string" ? password : "";

	if (!value) {
		return "Password is required";
	}

	if (value.length < PASSWORD_MIN_LENGTH || value.length > PASSWORD_MAX_LENGTH) {
		return `Password must be ${PASSWORD_MIN_LENGTH}-${PASSWORD_MAX_LENGTH} characters`;
	}

	return null;
}
