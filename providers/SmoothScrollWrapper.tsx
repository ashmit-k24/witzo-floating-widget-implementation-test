"use client";

import { useEffect, useRef } from "react";
import Lenis from "lenis";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import gsap from "gsap";

gsap.registerPlugin(ScrollTrigger);

export default function SmoothScrollWrapper({ children }: { children: React.ReactNode }) {
	const lenisRef = useRef<Lenis | null>(null);

	useEffect(() => {
		const lenis = new Lenis({
			lerp: 0.12,
		});

		lenisRef.current = lenis;

		let animationFrame: number;

		const raf = (time: number) => {
			lenis.raf(time);
			animationFrame = requestAnimationFrame(raf);
		};

		animationFrame = requestAnimationFrame(raf);

		// Only update ScrollTrigger when needed
		lenis.on("scroll", ScrollTrigger.update);

		return () => {
			lenis.destroy();
			cancelAnimationFrame(animationFrame);
		};
	}, []);

	return <>{children}</>;
}
