"use client";

import { useState, useEffect } from "react";

export const useDeviceType = () => {
	const [isApple, setIsApple] = useState(false);

	useEffect(() => {
		if (typeof window === "undefined") return;

		const ua = window.navigator.userAgent.toLowerCase();

		// Basic checks for iOS devices
		const isIOS = /iphone|ipad|ipod/.test(ua);

		// Check for MacOS (Desktop Safari/Chrome on Mac)
		const isMac = /macintosh/.test(ua);

		// Specific Safari check (to differentiate from Chrome on Mac)
		const isSafari = /^((?!chrome|android).)*safari/i.test(ua);

		// iPads on iOS 13+ can report as Macintosh, but have touch points
		const isIPadPro = window.navigator.platform === "MacIntel" && window.navigator.maxTouchPoints > 1;

		// The user defined "safari, ios, iphone, mac etc" as one group
		setIsApple(isIOS || isMac || isSafari || isIPadPro);
	}, []);

	return { isApple };
};
