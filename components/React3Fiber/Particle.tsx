"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import * as THREE from "three";
import { useFrame, useThree } from "@react-three/fiber";
import { CapsuleRingsPointCloud } from "./utils/shapes";
import { getSurfaceWaveTangentialPosition } from "./utils/movement";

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

/**
 *
 * @param props required to define the particle
 * @returns Particles
 */
export function Particles({ shape, size, style }: ParticlesProps) {
	const clock = useRef(new THREE.Clock()).current;
	const pointsRef = useRef<THREE.Points>(null);
	const geometryRef = useRef<THREE.BufferGeometry>(null);
	const [mouse, setMouse] = useState({ x: 0, y: 0 });
	const { viewport } = useThree();

	// Generate 1000 random particle positions
	const particles = useMemo(() => {
		//const positions = SphericalPoints(shape.minRadius, shape.maxRadius);
		const positions = CapsuleRingsPointCloud(4, 10, 2.5, 50, 5);
		return new Float32Array(positions);
	}, []);

	// Rotate particles subtly each frame
	useFrame(() => {
		if (pointsRef.current) {
			const target = new THREE.Vector3(
				mouse.x * (viewport.width / 2) * 0.1,
				mouse.y * (viewport.height / 2) * 0.1,
				0.8,
			);
			pointsRef.current.lookAt(target);
		}

		if (geometryRef.current) {
			const positions = geometryRef.current.attributes.position as THREE.BufferAttribute;

			for (let i = 0; i < positions.count; i++) {
				// Example: move each particle along Y axis
				const position = new THREE.Vector3(positions.getX(i), positions.getY(i), positions.getZ(i));
				const nextPosition = getSurfaceWaveTangentialPosition(
					position,
					new THREE.Vector3(0, 0, 0),
					clock.getElapsedTime(),
				);
				positions.setXYZ(i, nextPosition.x, nextPosition.y, nextPosition.z);
			}
			// Notify Three.js the position attribute has changed
			positions.needsUpdate = true;
		}
	});

	//Cursor movement
	useEffect(() => {
		const handleMouseMove = (e: MouseEvent) => {
			let x = (e.clientX / window.innerWidth) * 2 - 1;
			let y = -(e.clientY / window.innerHeight) * 2 + 1;

			setMouse({ x, y });
		};

		window.addEventListener("mousemove", handleMouseMove);
		return () => window.removeEventListener("mousemove", handleMouseMove);
	}, []);

	return (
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
			<pointsMaterial color={style.colorHexCode} size={size} sizeAttenuation transparent opacity={0.4} />
		</points>
	);
}
