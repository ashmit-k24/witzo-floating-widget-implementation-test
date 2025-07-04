"use client";
import { useGLTF } from "@react-three/drei";
import { useFrame, useLoader, useThree } from "@react-three/fiber";
import { useCallback, useEffect, useMemo, useRef } from "react";
import * as THREE from "three";
import type { GLTF } from "three-stdlib";
import { RGBELoader } from "three-stdlib";

export interface ModelProps {
	eyeId: EyeID;
}

export type EyeID = { l: string; r: string };

interface BlinkState {
	blinkProgress: number;
	isBlinking: boolean;
	nextBlinkTime: number;
	blinkEndTime: number;
	blinkStartTime: number;
}

function getRandomBlinkInterval(): number {
	return 1 + Math.random() * 2.5;
}

function createBlinkState(clock: THREE.Clock): BlinkState {
	const now = clock.getElapsedTime();
	return {
		isBlinking: false,
		blinkProgress: 0,
		nextBlinkTime: now + getRandomBlinkInterval(),
		blinkEndTime: 0,
		blinkStartTime: now,
	};
}

function updateEyes(
	clock: THREE.Clock,
	eyeL: THREE.Object3D,
	eyeR: THREE.Object3D,
	blinkState: BlinkState,
	blinkDuration = 0.3,
): void {
	const time = clock.getElapsedTime();

	if (!blinkState.isBlinking && time >= blinkState.nextBlinkTime) {
		blinkState.isBlinking = true;
		blinkState.blinkStartTime = time;
		blinkState.blinkEndTime = time + blinkDuration;
	}

	if (blinkState.isBlinking && time >= blinkState.blinkEndTime) {
		blinkState.isBlinking = false;
		blinkState.nextBlinkTime = time + getRandomBlinkInterval();
	}

	const duration = blinkState.blinkEndTime - blinkState.blinkStartTime;
	if (blinkState.isBlinking && duration > 0) {
		const current = time - blinkState.blinkStartTime;
		blinkState.blinkProgress = current / duration;
	}

	const scaleY = blinkState.isBlinking ? 0.03 * (1 - Math.sin(blinkState.blinkProgress * Math.PI)) : 0.02;

	eyeL.scale.set(0.02, 0.1, scaleY);
	eyeR.scale.set(0.02, 0.1, scaleY);
}

function applyMaterials(scene: THREE.Group, exclusionList: string[], envMap: THREE.Texture): void {
	scene.traverse((child) => {
		if (!(child instanceof THREE.Mesh)) return;
		const mesh = child as THREE.Mesh;
		const material = mesh.material;
		if (Array.isArray(material)) return;

		if (exclusionList.includes(mesh.name)) {
			mesh.material = new THREE.MeshPhysicalMaterial({
				color: 0xffffff,
				metalness: 0.1,
				roughness: 0.2,
				clearcoat: 1.0,
				clearcoatRoughness: 0.05,
				ior: 1.4,
				transmission: 0,
				envMap,
				envMapIntensity: 0.05,
				transparent: false,
				opacity: 1,
				emissiveIntensity: 0.1,
			});
			mesh.material.needsUpdate = true;
			return;
		}

		const physMat = material as THREE.MeshPhysicalMaterial;
		physMat.transmission = 1.0;
		physMat.ior = 1.5;
		physMat.thickness = 0;
		physMat.metalness = 0.0;
		physMat.roughness = 0.0;
		physMat.envMap = envMap;
		physMat.envMapIntensity = 0.0;
		physMat.emissiveMap = physMat.map;
		physMat.emissive.set(0xffffff);
		physMat.emissiveIntensity = 0.05;
		physMat.transparent = true;
		physMat.opacity = 1.0;
		physMat.needsUpdate = true;
	});
}

export function Model({ eyeId }: ModelProps) {
	const gltf = useGLTF("/witzo_remake.glb") as GLTF;
	const { scene } = gltf;
	const clock = useRef(new THREE.Clock()).current;
	const blinkState = useRef(createBlinkState(clock)).current;
	const mouseRef = useRef({ x: 0, y: 0 });

	// grab helpers from R3F
	const { viewport, invalidate } = useThree();

	// refs for eyes and target vector
	const eyeLRef = useRef<THREE.Object3D>(null);
	const eyeRRef = useRef<THREE.Object3D>(null);
	const targetVec = useRef(new THREE.Vector3()).current;

	// load environment map once
	const envMap = useLoader(RGBELoader, "/env.hdr");
	envMap.mapping = THREE.EquirectangularReflectionMapping;

	// Memoize the cloned scene to prevent recreation on every render
	const clonedScene = useMemo(() => {
		const cloned = scene.clone();
		cloned.position.z = 5;
		return cloned;
	}, [scene]);

	// one-time material & eye lookup
	useEffect(() => {
		applyMaterials(clonedScene, [eyeId.l, eyeId.r], envMap);
		clonedScene.traverse((child) => {
			if (child.name === eyeId.l) eyeLRef.current = child;
			if (child.name === eyeId.r) eyeRRef.current = child;
		});
	}, [clonedScene, envMap, eyeId.l, eyeId.r]);

	// Throttle mouse tracking to reduce render frequency
	const throttledMouseMove = useCallback(
		throttle((e: MouseEvent) => {
			mouseRef.current.x = -((e.clientX / window.innerWidth) * 2 - 1);
			mouseRef.current.y = (e.clientY / window.innerHeight) * 2 - 1;
			invalidate();
		}, 16), // ~60fps
		[invalidate],
	);

	// track pointer without React renders
	useEffect(() => {
		window.addEventListener("mousemove", throttledMouseMove);
		return () => window.removeEventListener("mousemove", throttledMouseMove);
	}, [throttledMouseMove]);

	// animation loop - only run when needed
	useFrame(() => {
		const { x, y } = mouseRef.current;
		targetVec.set(x * (viewport.width / 2) * 0.2, y * (viewport.height / 2) * 0.2, 0.8);
		clonedScene.lookAt(targetVec);

		if (eyeLRef.current && eyeRRef.current) {
			updateEyes(clock, eyeLRef.current, eyeRRef.current, blinkState);
		}
	});

	return <primitive object={clonedScene} scale={10} />;
}

// Throttle utility function
function throttle<T extends (...args: any[]) => any>(func: T, limit: number): T {
	let inThrottle: boolean;
	return function (this: any, ...args: Parameters<T>) {
		if (!inThrottle) {
			func.apply(this, args);
			inThrottle = true;
			setTimeout(() => (inThrottle = false), limit);
		}
	} as T;
}

useGLTF.preload("/witzo_remake.glb");
