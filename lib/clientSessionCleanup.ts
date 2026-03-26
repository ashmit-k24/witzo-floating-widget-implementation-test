"use client";

import { queryClient } from "@/providers/QueryProvider";
import { tokenRefreshManager } from "@/lib/tokenRefreshManager";
import { clearPersistedPendingScrapeUrl, clearSourcesRefreshSessionLock } from "@/lib/scrapeSessionState";

let hasTriggeredAuthRedirect = false;

export function clearClientSessionState() {
	if (typeof window === "undefined") {
		return;
	}

	tokenRefreshManager.stop();
	localStorage.removeItem("witzo_user");
	localStorage.removeItem("witzo_token_expiry");
	localStorage.removeItem("witzo_system_message_settings");
	localStorage.removeItem("dashboard-theme");
	sessionStorage.clear();
	queryClient.clear();

	document.cookie.split(";").forEach((cookie) => {
		const eqPos = cookie.indexOf("=");
		const name = eqPos > -1 ? cookie.slice(0, eqPos).trim() : cookie.trim();
		if (!name) return;
		document.cookie = `${name}=;expires=Thu, 01 Jan 1970 00:00:00 GMT;path=/;`;
	});
}

export function clearOnboardingTransientState() {
	if (typeof window === "undefined") {
		return;
	}

	clearSourcesRefreshSessionLock();
	clearPersistedPendingScrapeUrl();
	localStorage.removeItem("witzo_system_message_settings");
	queryClient.removeQueries({ queryKey: ["scrapeProgress"] });
	queryClient.removeQueries({ queryKey: ["sources"] });
	queryClient.removeQueries({ queryKey: ["systemMessage"] });
}

export function handleExpiredOrDeletedSession(redirectTo: string = "/") {
	if (typeof window === "undefined") {
		return;
	}

	clearClientSessionState();

	if (hasTriggeredAuthRedirect) {
		return;
	}

	hasTriggeredAuthRedirect = true;
	window.location.replace(redirectTo);
}
