"use client";

import { useMemo, useRef } from "react";
import * as THREE from "three";
import { CapsuleRingsPointCloud } from "../utils/shapes";
import { ParticlesAnimation } from "./ParticleAnimation";

interface ParticlesProps {
	style: {
		colorHexCode: string;
		opacity: number;
	};
	size: number;
	isVisible: boolean;
}

export function Particles({ size, style, isVisible }: ParticlesProps) {
	const pointsRef = useRef<THREE.Points>(null);
	const geometryRef = useRef<THREE.BufferGeometry>(null);

	const particles = useMemo(() => {
		const positions = CapsuleRingsPointCloud(4, 20, 2.5, 50, 5);
		return new Float32Array(positions);
	}, []);

	return (
		<>
			{isVisible && (
				<>
					<points ref={pointsRef}>
						<bufferGeometry ref={geometryRef}>
							<bufferAttribute
								attach="attributes-position"
								count={particles.length / 3}
								array={particles}
								itemSize={3}
								args={[particles, 3]}
							/>
						</bufferGeometry>
						<pointsMaterial
							color={style.colorHexCode}
							size={size}
							sizeAttenuation
							transparent
							opacity={style.opacity}
						/>
					</points>

					<ParticlesAnimation pointsRef={pointsRef} geometryRef={geometryRef} />
				</>
			)}
		</>
	);
}
