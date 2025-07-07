"use client";

import { useThree, useFrame } from "@react-three/fiber";
import { useRef, useMemo, useEffect } from "react";
import { getSurfaceSpiralPulseEffect } from "./utils/movement";
import { CapsuleRingsPointCloud } from "./utils/shapes";
import * as THREE from "three";

interface ParticlesProps {
	style: {
		colorHexCode: string;
		opacity: number;
	};
	size: number;
	isVisible: boolean;
}

export function Particles({ size, style, isVisible }: ParticlesProps) {
	const clock = useRef(new THREE.Clock()).current;
	const pointsRef = useRef<THREE.Points>(null);
	const geometryRef = useRef<THREE.BufferGeometry>(null);
	const mouseRef = useRef({ x: 0, y: 0 });

	const { viewport } = useThree();

	const particles = useMemo(() => {
		const positions = CapsuleRingsPointCloud(4, 20, 2.5, 50, 5);
		return new Float32Array(positions);
	}, []);

	const targetVec = useRef(new THREE.Vector3()).current;
	const currentPos = useRef(new THREE.Vector3()).current;
	const lastLookTarget = useRef(new THREE.Vector3()).current;

	useEffect(() => {
		let rafId: number | null = null;

		const handleMouseMove = (e: MouseEvent) => {
			if (rafId) cancelAnimationFrame(rafId);
			rafId = requestAnimationFrame(() => {
				const x = (e.clientX / window.innerWidth) * 2 - 1;
				const y = -(e.clientY / window.innerHeight) * 2 + 1;
				mouseRef.current = { x, y };
			});
		};

		window.addEventListener("mousemove", handleMouseMove);
		return () => {
			window.removeEventListener("mousemove", handleMouseMove);
			if (rafId) cancelAnimationFrame(rafId);
		};
	}, []);

	useFrame(() => {
		if (!isVisible) return;

		const elapsed = clock.getElapsedTime();

		// Orient points group towards cursor
		targetVec.set(
			mouseRef.current.x * (viewport.width / 2) * 0.1,
			mouseRef.current.y * (viewport.height / 2) * 0.1,
			0.8,
		);

		if (pointsRef.current && targetVec.distanceToSquared(lastLookTarget) > 0.0001) {
			pointsRef.current.lookAt(targetVec);
			lastLookTarget.copy(targetVec);
		}

		// Update particle positions
		if (geometryRef.current) {
			const posAttr = geometryRef.current.attributes.position as THREE.BufferAttribute;

			for (let i = 0; i < posAttr.count; i++) {
				currentPos.set(posAttr.getX(i), posAttr.getY(i), posAttr.getZ(i));

				const nextPos = getSurfaceSpiralPulseEffect(currentPos, new THREE.Vector3(0, 0, 0), elapsed, 0.04, 1, 50, 0.1);

				posAttr.setXYZ(i, nextPos.x, nextPos.y, nextPos.z);
			}

			posAttr.needsUpdate = true;
		}
	});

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
