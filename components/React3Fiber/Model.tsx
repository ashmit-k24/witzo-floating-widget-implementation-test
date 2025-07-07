"use client";

import { useGLTF } from "@react-three/drei";
import { useLoader, useThree } from "@react-three/fiber";
import { useEffect, useRef, useMemo } from "react";
import * as THREE from "three";
import type { GLTF } from "three-stdlib";
import { RGBELoader } from "three-stdlib";

export interface ModelProps {
	eyeId: EyeID;
	isVisible: boolean;
}

export type EyeID = { l: string; r: string };

interface BlinkState {
	blinkProgress: number;
	isBlinking: boolean;
	nextBlinkTime: number;
	blinkEndTime: number;
	blinkStartTime: number;
}

const BLINK_DURATION = 0.3;
const getRandomBlinkInterval = () => 1 + Math.random() * 2.5;

const createBlinkState = (clock: THREE.Clock): BlinkState => {
	const now = clock.getElapsedTime();
	return {
		isBlinking: false,
		blinkProgress: 0,
		nextBlinkTime: now + getRandomBlinkInterval(),
		blinkEndTime: 0,
		blinkStartTime: now,
	};
};

const updateEyes = (clock: THREE.Clock, eyeL: THREE.Object3D, eyeR: THREE.Object3D, state: BlinkState): void => {
	const time = clock.getElapsedTime();

	if (!state.isBlinking && time >= state.nextBlinkTime) {
		state.isBlinking = true;
		state.blinkStartTime = time;
		state.blinkEndTime = time + BLINK_DURATION;
	}

	if (state.isBlinking && time >= state.blinkEndTime) {
		state.isBlinking = false;
		state.nextBlinkTime = time + getRandomBlinkInterval();
	}

	if (state.isBlinking) {
		const progress = (time - state.blinkStartTime) / (state.blinkEndTime - state.blinkStartTime);
		state.blinkProgress = progress;
	}

	const scaleY = state.isBlinking ? 0.03 * (1 - Math.sin(state.blinkProgress * Math.PI)) : 0.02;
	eyeL.scale.set(0.02, 0.1, scaleY);
	eyeR.scale.set(0.02, 0.1, scaleY);
};

const applyMaterials = (scene: THREE.Group, exclude: string[], envMap: THREE.Texture): void => {
	scene.traverse((child) => {
		if (!(child instanceof THREE.Mesh)) return;
		const mesh = child as THREE.Mesh;
		const material = mesh.material;
		if (Array.isArray(material)) return;

		if (exclude.includes(mesh.name)) {
			mesh.material = new THREE.MeshPhysicalMaterial({
				color: 0xffffff,
				metalness: 0,
				roughness: 1,
				clearcoat: 1,
				clearcoatRoughness: 0.05,
				ior: 1.4,
				transmission: 0,
				envMap,
				envMapIntensity: 0.05,
				emissive: 0xff808080,
				emissiveIntensity: 5,
			});
			return;
		}

		const mat = material as THREE.MeshPhysicalMaterial;
		mat.transmission = 1;
		mat.ior = 1.5;
		mat.thickness = 0;
		mat.metalness = 0;
		mat.roughness = 0;
		mat.envMap = envMap;
		mat.envMapIntensity = 0;
		mat.emissiveMap = mat.map;
		mat.emissive.set(0xffffff);
		mat.emissiveIntensity = 0.2;
		mat.transparent = true;
	});
};

export function Model({ eyeId, isVisible }: ModelProps) {
	const gltf = useGLTF("/witzo_remake.glb") as GLTF;
	const { scene } = gltf;
	const { viewport, invalidate } = useThree();
	const envMap = useLoader(RGBELoader, "/env.hdr");

	const clock = useMemo(() => new THREE.Clock(), []);
	const blinkState = useRef(createBlinkState(clock));

	const eyeLRef = useRef<THREE.Object3D>(null);
	const eyeRRef = useRef<THREE.Object3D>(null);
	const targetRef = useRef(new THREE.Vector3());
	const mouseRef = useRef({ x: 0, y: 0 });
	const lastTargetRef = useRef(new THREE.Vector3());

	// Initial scene setup
	useEffect(() => {
		scene.position.z = 5;
		scene.scale.set(-10, 10, 10);

		scene.traverse((child) => {
			if (child.name === eyeId.l) eyeLRef.current = child;
			else if (child.name === eyeId.r) eyeRRef.current = child;
		});

		envMap.mapping = THREE.EquirectangularReflectionMapping;
		applyMaterials(scene, [eyeId.l, eyeId.r], envMap);
	}, [scene, envMap, eyeId]);

	// Mouse move tracking
	useEffect(() => {
		let rafId: number;

		const onMouseMove = (e: MouseEvent) => {
			if (rafId) cancelAnimationFrame(rafId);
			rafId = requestAnimationFrame(() => {
				const x = (e.clientX / window.innerWidth) * 2 - 1;
				const y = -(e.clientY / window.innerHeight) * 2 + 1;
				mouseRef.current = { x: -x, y: -y };
			});
		};

		window.addEventListener("mousemove", onMouseMove);
		return () => {
			window.removeEventListener("mousemove", onMouseMove);
			if (rafId) cancelAnimationFrame(rafId);
		};
	}, []);

	// Animation loop — only when visible
	useEffect(() => {
		if (!isVisible) return;

		let animationFrameId: number;

		const animate = () => {
			// Update target position from mouse
			targetRef.current.set(
				mouseRef.current.x * (viewport.width / 2) * 0.1,
				mouseRef.current.y * (viewport.height / 2) * 0.1,
				0.8,
			);

			// Throttle lookAt to avoid unnecessary updates
			if (targetRef.current.distanceToSquared(lastTargetRef.current) > 0.0001) {
				scene.lookAt(targetRef.current);
				lastTargetRef.current.copy(targetRef.current);
			}

			// Blink update
			if (eyeLRef.current && eyeRRef.current) {
				updateEyes(clock, eyeLRef.current, eyeRRef.current, blinkState.current);
			}

			invalidate();
			animationFrameId = requestAnimationFrame(animate);
		};

		animate();

		return () => {
			cancelAnimationFrame(animationFrameId);
		};
	}, [isVisible, viewport, invalidate, scene, clock]);

	return <primitive object={scene} />;
}

useGLTF.preload("/witzo_remake.glb");
