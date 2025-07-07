"use client";

"use client";

import { usePathname } from "next/navigation";
import { useEffect } from "react";

export default function ScrollToTop() {
	const pathname = usePathname();

	useEffect(() => {
		const html = document.documentElement;
		html.scrollTo({ top: 0, left: 0, behavior: "instant" }); // or 'smooth'
	}, [pathname]);

	return null;
}
