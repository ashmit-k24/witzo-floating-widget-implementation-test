const CONTROL_CHARS_REGEX = /[\u0000-\u0008\u000B\u000C\u000E-\u001F\u007F]/g;

export function sanitizeString(value: string): string {
	return value.replace(CONTROL_CHARS_REGEX, "").trim();
}

export function sanitizeValue<T>(value: T): T {
	if (typeof value === "string") {
		return sanitizeString(value) as T;
	}
	if (Array.isArray(value)) {
		return value.map((item) => sanitizeValue(item)) as T;
	}
	if (
		value &&
		typeof value === "object" &&
		!(value instanceof Date) &&
		!(value instanceof File) &&
		!(value instanceof Blob) &&
		!(value instanceof FormData)
	) {
		const output: Record<string, unknown> = {};
		for (const [key, nestedValue] of Object.entries(value as Record<string, unknown>)) {
			output[key] = sanitizeValue(nestedValue);
		}
		return output as T;
	}
	return value;
}

export function isValidHttpUrl(url: string): boolean {
	try {
		const parsed = new URL(url);
		return parsed.protocol === "http:" || parsed.protocol === "https:";
	} catch {
		return false;
	}
}

export function normalizeHttpUrl(url: string): string {
	const sanitized = sanitizeString(url);
	if (!sanitized) return sanitized;
	if (/^https?:\/\//i.test(sanitized)) return sanitized;
	// Strip leading // (protocol-relative) before adding https
	const stripped = sanitized.replace(/^\/\//, "");
	return `https://${stripped}`;
}

function normalizeComparableWebsiteRoot(url: string): string | null {
	try {
		const parsed = new URL(normalizeHttpUrl(url));
		const hostname = parsed.hostname.toLowerCase().replace(/^www\./, "");
		const pathname = parsed.pathname === "/" ? "" : parsed.pathname.replace(/\/+$/, "");

		return `${hostname}${pathname}`;
	} catch {
		return null;
	}
}

export function areEquivalentWebsiteRootUrls(firstUrl?: string | null, secondUrl?: string | null): boolean {
	if (!firstUrl || !secondUrl) {
		return false;
	}

	const firstComparable = normalizeComparableWebsiteRoot(firstUrl);
	const secondComparable = normalizeComparableWebsiteRoot(secondUrl);

	return firstComparable !== null && firstComparable === secondComparable;
}
