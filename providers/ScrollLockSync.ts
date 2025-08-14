"use client";
import { useEffect } from "react";

export default function ScrollLockSync() {
	useEffect(() => {
		const apply = () => {
			const val = document.body.getAttribute("data-scroll-locked");
			if (val === "1") {
				// Add overflow hidden with !important on <html>
				document.documentElement.style.setProperty("overflow", "hidden", "important");
			} else {
				// Remove the inline style so normal CSS can take over
				document.documentElement.style.removeProperty("overflow");
			}
		};

		const observer = new MutationObserver(apply);
		observer.observe(document.body, {
			attributes: true,
			attributeFilter: ["data-scroll-locked"],
		});

		// Initial sync
		apply();

		return () => observer.disconnect();
	}, []);

	return null;
}
