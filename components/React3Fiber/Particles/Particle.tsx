"use client";

import { useEffect, useMemo, useRef } from "react";
import * as THREE from "three";
import { CapsuleRingsPointCloud } from "../utils/shapes";
import { ParticlesAnimation } from "./ParticleAnimation";
import { generateGradientColors } from "../utils/colors";

interface ParticlesProps {
	style: {
		colorHexCode: string;
		opacity: number;
	};
	size: number;
	isVisible: boolean;
}

const vertexShader = `
	
	varying vec3 vColor;

	void main() {
		vColor = color;
		vec4 mvPosition = modelViewMatrix * vec4(position, 1.0);
		gl_PointSize = 2.0;
		gl_Position = projectionMatrix * mvPosition;
	}

`;

const fragmentShader = `
	precision mediump float;

	varying vec3 vColor;

	void main() {
		// Make circular points (optional — remove if you want square points)
		float dist = distance(gl_PointCoord, vec2(0.5));
		if (dist > 0.5) discard;

		gl_FragColor = vec4(vColor, 1.0);
	}

`;

export function Particles({ size, style, isVisible }: ParticlesProps) {
	const pointsRef = useRef<THREE.Points>(null);
	const geometryRef = useRef<THREE.BufferGeometry>(null);

	const { particles, colors } = useMemo(() => {
		const positions = CapsuleRingsPointCloud(4, 20, 2.5, 50, 5);
		const particlesArray = new Float32Array(positions);
		const colorsArray = generateGradientColors(particlesArray);
		return { particles: particlesArray, colors: colorsArray };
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
							<bufferAttribute
								attach="attributes-color"
								count={colors.length / 3}
								array={colors}
								itemSize={3}
								args={[colors, 3]}
							/>
						</bufferGeometry>
						{/* <pointsMaterial
							color={style.colorHexCode}
							size={size}
							sizeAttenuation
							transparent
							opacity={style.opacity}
						/> */}
						<shaderMaterial
							vertexColors
							transparent
							depthWrite={false}
							blending={THREE.NormalBlending}
							vertexShader={vertexShader}
							fragmentShader={fragmentShader}
						/>
					</points>

					<ParticlesAnimation pointsRef={pointsRef} geometryRef={geometryRef} />
				</>
			)}
		</>
	);
}
