"use client";

import React, { useRef } from "react";
import { DotLottie } from "@lottiefiles/dotlottie-web";
import useIsomorphicLayoutEffect from "./useIsomorphicLayoutEffect";

interface DotLottieCanvasProps extends React.CanvasHTMLAttributes<HTMLCanvasElement> {
	src?: string;
	data?: Record<string, unknown> | string;
	loop?: boolean;
	autoplay?: boolean;
	speed?: number;
}

export const DotLottieCanvas: React.FC<DotLottieCanvasProps> = ({
	src,
	data,
	style,
	loop = true,
	autoplay = true,
	speed = 1,
	...props
}) => {
	const ref = useRef<HTMLCanvasElement>(null);
	const dotLottieRef = useRef<DotLottie | null>(null);

	useIsomorphicLayoutEffect(() => {
		if (!ref.current || (!src && !data)) return;

		const config = {
			canvas: ref.current,
			src,
			data,
			loop,
			autoplay,
			speed,
			renderConfig: {
				autoResize: true,
				devicePixelRatio: typeof window !== "undefined" ? window.devicePixelRatio : 1,
			},
		};

		const dotLottie = new DotLottie(config);
		dotLottieRef.current = dotLottie;

		return () => {
			if (dotLottieRef.current) {
				dotLottieRef.current.destroy();
				dotLottieRef.current = null;
			}
		};
	}, [src, loop, autoplay, speed]);

	return <canvas ref={ref} style={{ display: "block", ...style }} {...props} />;
};
