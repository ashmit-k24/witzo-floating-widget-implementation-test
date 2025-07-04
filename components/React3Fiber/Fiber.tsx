"use client";

import { Canvas } from "@react-three/fiber";
import { Bloom, EffectComposer } from "@react-three/postprocessing";
import { Suspense } from "react";
import * as THREE from "three";
import AnimatedButton from "../Atoms/AnimatedButton/animatedButton";
import { EyeID, Model } from "./Model";
import { Particles } from "./Particle";

export default function Fiber() {
	const eyeId: EyeID = {
		l: "Cylinder002",
		r: "Cylinder003",
	};

	return (
		<div className="w-max-screen hidden md:block h-screen bg-[url('/assets/Banner_image.webp')] bg-cover bg-center">
			<div className="content absolute bottom-[60px] left-0 container overflow-x-hidden z-50">
				<div className="flex justify-between items-end w-full">
					<div className="left-content">
						<h1 className="text-white font-bold">
							AI Agent
							<br />
							Development Company
						</h1>
						<p className="text-white text-[24px] mt-3">Built For Smooth Workflow</p>
					</div>
					<div className="right-content  flex gap-7 justify-end">
						<AnimatedButton href="/" variant="filled" className=" border-none bg-white/13 backdrop-blur-lg">
							Build for me
						</AnimatedButton>
					</div>
				</div>
			</div>
			<Canvas
				gl={{
					toneMapping: THREE.ACESFilmicToneMapping,
					outputColorSpace: THREE.SRGBColorSpace,
				}}
				camera={{ position: new THREE.Vector3(0, 0, 9) }}
				dpr={[1, 2]} // Limit pixel ratio
				performance={{ min: 0.5 }} // Allow quality reduction under load
			>
				<Suspense fallback={null}>
					<ambientLight intensity={1} />
					<directionalLight position={[5, 5, 5]} intensity={0.1} />
					<Model eyeId={eyeId} />
					<Particles size={0.01} style={{ colorHexCode: "#ffffff", opacity: 0.3 }} />
					<EffectComposer>
						<Bloom intensity={1.5} luminanceThreshold={0.1} luminanceSmoothing={0.9} />
					</EffectComposer>
				</Suspense>
			</Canvas>
		</div>
	);
}
