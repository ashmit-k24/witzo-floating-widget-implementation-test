"use client";
import { useGLTF } from "@react-three/drei";
import { useFrame, useLoader, useThree } from "@react-three/fiber";
import { useEffect, useRef } from "react";
import * as THREE from "three";
import type { GLTF } from "three-stdlib";
import { RGBELoader } from "three-stdlib";

export interface ModelProps {
	eyeId: EyeID;
	isVisible: boolean;
}

export type EyeID = {
	l: string;
	r: string;
};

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
				metalness: 0.0,
				roughness: 1,
				clearcoat: 1.0,
				clearcoatRoughness: 0.05,
				ior: 1.4,
				transmission: 0,
				envMap,
				envMapIntensity: 0.05,
				transparent: false,
				opacity: 1,
				emissive: 0xff808080,
				emissiveIntensity: 5,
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
		physMat.emissiveIntensity = 0.2;
		physMat.transparent = true;
		physMat.opacity = 1.0;
		physMat.needsUpdate = true;
	});
}

export function Model({ eyeId, isVisible }: ModelProps) {
	const gltf = useGLTF("/witzo_remake.glb") as GLTF;
	const { scene } = gltf;
	const { viewport, invalidate } = useThree();

	/*Environment Map */
	const envMap = useLoader(RGBELoader, "/env.hdr");

	/**Blink */
	const clock = useRef(new THREE.Clock()).current;
	const blinkState = useRef<BlinkState>(createBlinkState(clock));

	/** */
	const eyeLRef = useRef<THREE.Object3D>(null);
	const eyeRRef = useRef<THREE.Object3D>(null);
	const targetRef = useRef(new THREE.Vector3());
	const mouseRef = useRef({ x: 0, y: 0 });

	/**Optimised frame render */
	const frameRef = useRef<null | (() => void)>(null);

	useEffect(() => {
		scene.position.z = 5;
		scene.scale.set(-10, 10, 10);
		scene.traverse((child) => {
			if (child.name === eyeId.l) {
				eyeLRef.current = child;
			} else if (child.name === eyeId.r) {
				eyeRRef.current = child;
			}
		});
		envMap.mapping = THREE.EquirectangularReflectionMapping;
		applyMaterials(scene, [eyeId.l, eyeId.r], envMap);
	}, [scene, envMap]);

	useEffect(() => {
		//RequestAnimationFrame Id
		let rafId: number;
		const handleMouseMove = (e: MouseEvent) => {
			if (rafId) cancelAnimationFrame(rafId);
			rafId = requestAnimationFrame(() => {
				const x = (e.clientX / window.innerWidth) * 2 - 1;
				const y = -(e.clientY / window.innerHeight) * 2 + 1;
				mouseRef.current = { x: -x, y: -y };
			});
		};
		window.addEventListener("mousemove", handleMouseMove);
		return () => window.removeEventListener("mousemove", handleMouseMove);
	}, []);

	useEffect(() => {
		if (!isVisible) return;

		frameRef.current = () => {
			targetRef.current.set(
				mouseRef.current.x * (viewport.width / 2) * 0.1,
				mouseRef.current.y * (viewport.height / 2) * 0.1,
				0.8,
			);
			scene.lookAt(targetRef.current);
			if (blinkState.current && eyeLRef.current && eyeRRef.current) {
				updateEyes(clock, eyeLRef.current, eyeRRef.current, blinkState.current);
			}
		};

		invalidate();

		return () => {
			frameRef.current = null;
		};
	}, [isVisible]);

	useFrame(() => {
		if (frameRef.current) frameRef.current();
	});

	return <primitive object={scene} />;
}
useGLTF.preload("/witzo_remake.glb");
