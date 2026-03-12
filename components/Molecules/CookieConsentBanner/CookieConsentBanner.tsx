"use client";

import Link from "next/link";
import { useEffect, useState } from "react";

import {
	COOKIE_CONSENT_ACCEPTED,
	COOKIE_CONSENT_MAX_AGE_SECONDS,
	COOKIE_CONSENT_NAME,
	COOKIE_CONSENT_REJECTED,
} from "@/lib/cookieConsent";

type CookieChoice = typeof COOKIE_CONSENT_ACCEPTED | typeof COOKIE_CONSENT_REJECTED;

const setConsentCookie = (choice: CookieChoice) => {
	document.cookie = `${COOKIE_CONSENT_NAME}=${choice}; path=/; max-age=${COOKIE_CONSENT_MAX_AGE_SECONDS}; samesite=lax`;
};

const getConsentCookie = (): CookieChoice | null => {
	if (typeof document === "undefined") {
		return null;
	}

	const cookieValue = document.cookie
		.split(";")
		.map((part) => part.trim())
		.find((part) => part.startsWith(`${COOKIE_CONSENT_NAME}=`))
		?.split("=")[1];

	if (cookieValue === COOKIE_CONSENT_ACCEPTED || cookieValue === COOKIE_CONSENT_REJECTED) {
		return cookieValue;
	}

	return null;
};

export default function CookieConsentBanner() {
	const [isVisible, setIsVisible] = useState(false);

	useEffect(() => {
		const existingChoice = getConsentCookie();
		setIsVisible(!existingChoice);
	}, []);

	const handleChoice = (choice: CookieChoice) => {
		setConsentCookie(choice);
		setIsVisible(false);

		// Reload only when accepted so tracking scripts initialize immediately.
		if (choice === COOKIE_CONSENT_ACCEPTED) {
			window.location.reload();
		}
	};

	if (!isVisible) {
		return null;
	}

	return (
		<div className="fixed inset-x-0 bottom-0 z-[100] border-t border-[#2a2a33] bg-[#0b0b11]/95 backdrop-blur px-4 py-3">
			<div className="mx-auto flex w-full max-w-7xl flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
				<p className="text-sm text-white/80">
					We use cookies to improve your experience and analyze traffic. Read our{" "}
					<Link href="/cookies-policy" className="text-[#f59f74] underline underline-offset-2">
						Cookies Policy
					</Link>
					.
				</p>
				<div className="flex items-center gap-2">
					<button
						type="button"
						onClick={() => handleChoice(COOKIE_CONSENT_REJECTED)}
						className="rounded border border-[#2f3038] px-4 py-2 text-sm font-medium text-white/80 transition hover:text-white"
					>
						Reject
					</button>
					<button
						type="button"
						onClick={() => handleChoice(COOKIE_CONSENT_ACCEPTED)}
						className="rounded bg-white px-4 py-2 text-sm font-semibold text-black transition hover:bg-white/90"
					>
						Accept
					</button>
				</div>
			</div>
		</div>
	);
}
