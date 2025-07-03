"use client";
import { Canvas, useThree } from "@react-three/fiber";
import { Suspense, useEffect, useState } from "react";
import { Particles, SphericalDome } from "./Particle";
import { EyeID, Model } from "./Model";

export default function Fiber() {
	const shape: SphericalDome = {
		maxRadius: 2.5,
		minRadius: 1.5,
	};
	const style: {
		colorHexCode: string;
		opacity: number;
	} = {
		colorHexCode: "#ffffff",
		opacity: 0.3,
	};
	const eyeId: EyeID = {
		l: "Cylinder002",
		r: "Cylinder003",
	};

	return (
		<div className="w-max-screen h-screen">
			<Canvas style={{ background: "#000000" }}>
				<Suspense fallback={null}>
					<ambientLight intensity={5} />
					<directionalLight position={[5, 5, 5]} intensity={5} />
					<Model eyeId={eyeId} />
					<Particles shape={shape} style={style} size={0.01} />
				</Suspense>
			</Canvas>
		</div>
	);
}
