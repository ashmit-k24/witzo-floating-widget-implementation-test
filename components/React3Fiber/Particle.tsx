"use client";

import { useMemo, useRef } from "react";
import * as THREE from "three";
import { useFrame } from "@react-three/fiber";
import { SphericalPoints } from "./utils/shapes";
import { Canvas, useThree } from "@react-three/fiber";

interface ParticlesProps {
	style: {
		colorHexCode: string;
		opacity: number;
	};
	shape: SphericalDome;
	size: number;
}

export type SphericalDome = {
	minRadius: number;
	maxRadius: number;
	origin?: THREE.Vector3;
};

const RenderLoop = (points: THREE.Points) => {
	points.rotation.x += 0.01;
	points.rotation.y += 0.01;
	points.rotation.z += 0.01;
};

/**
 *
 * @param props required to define the particle
 * @returns Particles
 */
export function Particles({ shape, size, style }: ParticlesProps) {
	const pointsRef = useRef<THREE.Points>(null);

	// Generate 1000 random particle positions
	const particles = useMemo(() => {
		const positions = SphericalPoints(shape.minRadius, shape.maxRadius);
		console.log(positions);
		return new Float32Array(positions);
	}, []);

	// Rotate particles subtly each frame
	useFrame(() => {
		if (pointsRef.current) {
			// pointsRef.current.position.z-=1
			RenderLoop(pointsRef.current);
		}
	});

	return (
		<points ref={pointsRef}>
			<bufferGeometry>
				<bufferAttribute
					attach="attributes-position"
					count={particles.length / 3}
					array={particles}
					itemSize={3}
					args={[particles, 3]}
				/>
			</bufferGeometry>
			<pointsMaterial color={style.colorHexCode} size={size} sizeAttenuation transparent opacity={1} />
		</points>
	);
}
