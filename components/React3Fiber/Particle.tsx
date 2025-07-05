"use client";

import { useFrame, useThree } from "@react-three/fiber";
import { useEffect, useMemo, useRef, useState } from "react";
import * as THREE from "three";
import { getSurfaceWaveTangentialPosition } from "./utils/movement";
import { CapsuleRingsPointCloud } from "./utils/shapes";

interface ParticlesProps {
	style: {
		colorHexCode: string;
		opacity: number;
	};
	size: number;
	isVisible: boolean;
}

/**
 * Render a point cloud with dynamic wave and cursor-facing behavior.
 */
export function Particles({ size, style, isVisible }: ParticlesProps) {
	const clock = useRef(new THREE.Clock()).current;
	const pointsRef = useRef<THREE.Points>(null);
	const geometryRef = useRef<THREE.BufferGeometry>(null);
	const [mouse, setMouse] = useState({ x: 0, y: 0 });
	const { viewport } = useThree();

	// Precompute particle positions
	const particles = useMemo(() => {
		const positions = CapsuleRingsPointCloud(4, 10, 2.5, 50, 5);
		return new Float32Array(positions);
	}, []);

	useFrame(() => {
		if (!isVisible) return;

		// Orient towards cursor
		if (pointsRef.current) {
			const target = new THREE.Vector3(
				mouse.x * (viewport.width / 2) * 0.1,
				mouse.y * (viewport.height / 2) * 0.1,
				0.8,
			);
			pointsRef.current.lookAt(target);
		}

		// Animate wave movement
		if (geometryRef.current) {
			const posAttr = geometryRef.current.attributes.position as THREE.BufferAttribute;
			for (let i = 0; i < posAttr.count; i++) {
				const x = posAttr.getX(i);
				const y = posAttr.getY(i);
				const z = posAttr.getZ(i);
				const currentPos = new THREE.Vector3(x, y, z);
				const nextPos = getSurfaceWaveTangentialPosition(
					currentPos,
					new THREE.Vector3(0, 0, 0),
					clock.getElapsedTime(),
				);
				posAttr.setXYZ(i, nextPos.x, nextPos.y, nextPos.z);
			}
			posAttr.needsUpdate = true;
		}
	});

	useEffect(() => {
		const handleMouseMove = (e: MouseEvent) => {
			const x = (e.clientX / window.innerWidth) * 2 - 1;
			const y = -(e.clientY / window.innerHeight) * 2 + 1;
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
			<pointsMaterial color={style.colorHexCode} size={size} sizeAttenuation transparent opacity={style.opacity} />
		</points>
	);
}
