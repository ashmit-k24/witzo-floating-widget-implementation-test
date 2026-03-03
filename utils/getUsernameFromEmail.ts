export function getUsernameFromEmail(email?: string | null) {
	if (!email) return "";

	return email
		.split("@")[0]
		.replace(/[._-]+/g, " ")
		.replace(/\b\w/g, (char) => char.toUpperCase())
		.trim();
}
