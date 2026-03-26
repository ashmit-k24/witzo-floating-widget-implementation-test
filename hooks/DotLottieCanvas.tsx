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
	const activeSrcRef = useRef<string | null>(null);
	const destroyTimeoutRef = useRef<number | null>(null);

	useIsomorphicLayoutEffect(() => {
		if (!ref.current || !src) return;

		const canvas = ref.current;
		const resolvedSrc = new URL(src, window.location.origin).toString();
		if (destroyTimeoutRef.current !== null) {
			window.clearTimeout(destroyTimeoutRef.current);
			destroyTimeoutRef.current = null;
		}

		const renderConfig = {
			autoResize: true,
			devicePixelRatio: window.devicePixelRatio || 1,
			freezeOnOffscreen: true,
		};

		let player = playerRef.current;
		if (!player) {
			player = new DotLottie({
				canvas,
				src: resolvedSrc,
				autoplay: true,
				loop: true,
				renderConfig,
			});
			playerRef.current = player;
			activeSrcRef.current = resolvedSrc;
		} else if (activeSrcRef.current !== resolvedSrc) {
			void player.load({
				src: resolvedSrc,
				autoplay: true,
				loop: true,
				renderConfig,
			});
			activeSrcRef.current = resolvedSrc;
		}

		void player.resize();

		const handleReady = () => {
			void player.resize();
		};

		const handleLoad = () => {
			void player.resize();
		};

		const handleLoadError = (event: LoadErrorEvent) => {
			console.error("DotLottie load error", {
				src: resolvedSrc,
				error: event,
			});
		};

		const resizeObserver = new ResizeObserver(() => {
			void player.resize();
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
			destroyTimeoutRef.current = window.setTimeout(() => {
				void player?.destroy();
				playerRef.current = null;
				activeSrcRef.current = null;
				destroyTimeoutRef.current = null;
			}, 0);
		};
	}, [src]);

	return <canvas ref={ref} style={style} {...props} />;
};
