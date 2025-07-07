"use client";

import { useThree, useFrame } from "@react-three/fiber";
import { useEffect, useRef } from "react";
import * as THREE from "three";
import { getShootingStarEffect } from "../utils/movement";

interface ParticlesAnimationProps {
	pointsRef: React.RefObject<THREE.Points | null>;
	geometryRef: React.RefObject<THREE.BufferGeometry | null>;
}

export function ParticlesAnimation({ pointsRef, geometryRef }: ParticlesAnimationProps) {
	const clock = useRef(new THREE.Clock()).current;
	const { viewport } = useThree();
	const targetVec = useRef(new THREE.Vector3());
	const currentPos = useRef(new THREE.Vector3());
	const lastLookTarget = useRef(new THREE.Vector3());
	const mouseRef = useRef({ x: 0, y: 0 });

	// console.log("particle animation")

	useEffect(() => {
		let rafId: number | null = null;

		const handleMouseMove = (e: MouseEvent) => {
			if (rafId) cancelAnimationFrame(rafId);
			rafId = requestAnimationFrame(() => {
				const x = (e.clientX / window.innerWidth) * 2 - 1;
				const y = -(e.clientY / window.innerHeight) * 2 + 1;
				mouseRef.current = { x, y };
			});

			console.log("particle mouse movement");
		};

		window.addEventListener("mousemove", handleMouseMove);
		return () => {
			window.removeEventListener("mousemove", handleMouseMove);
			if (rafId) cancelAnimationFrame(rafId);
		};
	}, []);

	useFrame(() => {
		const elapsed = clock.getElapsedTime();

		targetVec.current.set(
			mouseRef.current.x * (viewport.width / 2) * 0.1,
			mouseRef.current.y * (viewport.height / 2) * 0.1,
			0.8,
		);

		if (pointsRef.current && targetVec.current.distanceToSquared(lastLookTarget.current) > 0.0001) {
			pointsRef.current.lookAt(targetVec.current);
			lastLookTarget.current.copy(targetVec.current);
		}

		if (geometryRef.current) {
			const posAttr = geometryRef.current.attributes.position as THREE.BufferAttribute;

			for (let i = 0; i < posAttr.count; i++) {
				currentPos.current.set(posAttr.getX(i), posAttr.getY(i), posAttr.getZ(i));

				const nextPos = getShootingStarEffect(currentPos.current, new THREE.Vector3(0, 0, 0), elapsed);

				posAttr.setXYZ(i, nextPos.x, nextPos.y, nextPos.z);
			}

			posAttr.needsUpdate = true;
		}

		console.log("particle use frame model");
	});

	return null;
}
