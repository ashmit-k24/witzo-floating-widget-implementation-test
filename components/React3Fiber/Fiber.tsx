"use client";

import { Canvas } from "@react-three/fiber";
import { Suspense, useEffect, useRef, useState } from "react";
import * as THREE from "three";
import AnimatedButton from "../Atoms/AnimatedButton/animatedButton";
import { EyeID, Model } from "./Model/Model";
import { Particles } from "./Particles/Particle";
import Lottie from "react-lottie-player";
import BannerJson from "../../public/assets/json/banner.json";

export default function Fiber() {
	const eyeId: EyeID = {
		l: "Cylinder002",
		r: "Cylinder003",
	};

	const containerRef = useRef<HTMLDivElement>(null);
	const [isVisible, setIsVisible] = useState(true);

	useEffect(() => {
		if (!containerRef.current) return;

		const observer = new IntersectionObserver(([entry]) => setIsVisible(entry.isIntersecting), { threshold: 0.1 });

		observer.observe(containerRef.current);

		return () => observer.disconnect();
	}, []);

	return (
		<div
			ref={containerRef}
			className="w-max-screen h-auto md:h-screen bg-[url('/assets/Banner_image.webp')] bg-cover bg-center"
		>
			<Canvas
				dpr={[1, 2]}
				onCreated={({ invalidate }) => {
					setInterval(() => invalidate(), 1000 / 30); // 30 FPS
				}}
				gl={{
					toneMapping: THREE.ACESFilmicToneMapping,
					outputColorSpace: THREE.SRGBColorSpace,
				}}
				camera={{ position: new THREE.Vector3(0, 0, 9.5) }}
				className="hidden md:block"
			>
				<Suspense fallback={null}>
					<ambientLight intensity={1} />
					<Model eyeId={eyeId} isVisible={isVisible} />
					<Particles size={0.01} style={{ colorHexCode: "#ffffff", opacity: 1 }} isVisible={isVisible} />
				</Suspense>
			</Canvas>
			<div className="content static md:absolute bottom-[40px] left-0 right-0 mx-auto container overflow-x-hidden z-50">
				<div className="flex flex-col w-full">
					<div className="left-content text-center">
						<h1 className="text-white mt-28 md:mt-0 font-bold">AI Agent Development Company</h1>
						<Lottie
							loop
							animationData={BannerJson}
							play
							className="
								h-auto w-full
								object-contain
								transition
								p-8
								block md:hidden
							"
						/>
						<p className="text-white mt-3 max-w-[1000px] mx-auto text-center">
							Ready to power your business with smart AI agents? Join Witzo’s waitlist today and be among the first to
							experience innovation that is shaping the future of business operations. Don’t miss out - join the
							waitlist today!
						</p>
					</div>
					<div className="right-content mb-10 md:mb-0 mt-4 flex gap-7 justify-center">
						<AnimatedButton href="/contact-us" variant="filled" className=" border-none bg-white/13 backdrop-blur-lg">
							Build for me
						</AnimatedButton>
					</div>
				</div>
			</div>
		</div>
	);
}
