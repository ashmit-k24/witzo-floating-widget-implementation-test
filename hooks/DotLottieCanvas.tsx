"use client";

import React, { useRef } from "react";
import { DotLottie, type LoadErrorEvent } from "@lottiefiles/dotlottie-web";
import useIsomorphicLayoutEffect from "./useIsomorphicLayoutEffect";

interface DotLottieCanvasProps extends React.CanvasHTMLAttributes<HTMLCanvasElement> {
	src: string;
}

export const DotLottieCanvas: React.FC<DotLottieCanvasProps> = ({ src, style, ...props }) => {
	const ref = useRef<HTMLCanvasElement>(null);
	const playerRef = useRef<DotLottie | null>(null);

	useIsomorphicLayoutEffect(() => {
		if (!ref.current || !src) return;

		const canvas = ref.current;
		DotLottie.setWasmUrl("/assets/lotties/dotlottie-player.wasm");
		playerRef.current?.destroy?.();

		const player = new DotLottie({
			canvas,
			src,
			autoplay: true,
			loop: true,
			renderConfig: {
				autoResize: true,
				devicePixelRatio: window.devicePixelRatio || 1,
			},
		});

		playerRef.current = player;

		const handleReady = () => {
			player.resize();
		};

		const handleLoad = () => {
			player.resize();
		};

		const handleLoadError = (event: LoadErrorEvent) => {
			console.error("DotLottie load error", event);
		};

		const resizeObserver = new ResizeObserver(() => {
			player.resize();
		});

		resizeObserver.observe(canvas);
		player.addEventListener("ready", handleReady);
		player.addEventListener("load", handleLoad);
		player.addEventListener("loadError", handleLoadError);

		return () => {
			resizeObserver.disconnect();
			player.removeEventListener("ready", handleReady);
			player.removeEventListener("load", handleLoad);
			player.removeEventListener("loadError", handleLoadError);
			player.destroy();
			playerRef.current = null;
		};
	}, [src]);

	return <canvas ref={ref} style={style} {...props} />;
};
