"use client";
import { useGLTF } from "@react-three/drei";
import { useLoader, useThree } from "@react-three/fiber";
import { useEffect, useState } from "react";
import { useFrame } from "@react-three/fiber";
import { useRef } from "react";
import * as THREE from "three";
import { RGBELoader } from "three-stdlib";

export interface ModelProps {
	eyeId: EyeID;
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

function createBlinkState(clock: THREE.Clock): BlinkState {
	return {
		isBlinking: true,
		blinkProgress: 0,
		nextBlinkTime: clock.getElapsedTime() + getRandomBlinkInterval(),
		blinkEndTime: 0,
		blinkStartTime: clock.getElapsedTime(),
	};
}

function getRandomBlinkInterval() {
	return 1 + Math.random() * 2.5; // next blink between 2-5 seconds
}

function updateEyes(
	clock: THREE.Clock,
	eyeL: THREE.Object3D<THREE.Object3DEventMap>,
	eyeR: THREE.Object3D<THREE.Object3DEventMap>,
	blinkState: BlinkState,
	blinkDuration = 0.3,
) {
	const time = clock.getElapsedTime();

	// Start blink
	if (!blinkState.isBlinking && time >= blinkState.nextBlinkTime) {
		blinkState.isBlinking = true;
		blinkState.blinkEndTime = time + blinkDuration;
		blinkState.blinkStartTime = time;
	}

	// End blink
	if (blinkState.isBlinking && time >= blinkState.blinkEndTime) {
		blinkState.isBlinking = false;
		blinkState.nextBlinkTime = time + getRandomBlinkInterval();
	}

	const duration = blinkState.blinkEndTime - blinkState.blinkStartTime;

	if (blinkState.isBlinking) {
		const current = time - blinkState.blinkStartTime;
		blinkState.blinkProgress = current / duration;
	}

	const scaleY = blinkState.isBlinking ? 0.03 * (1 - Math.sin(blinkState.blinkProgress * Math.PI)) : 0.02;

	eyeL.scale.set(0.02, 0.1, scaleY);
	eyeR.scale.set(0.02, 0.1, scaleY);
}

const Material = (scene: THREE.Group<THREE.Object3DEventMap>, exclusionList: string[], envMap: THREE.Texture) => {
	scene.traverse((mesh) => {
		//@ts-ignore
		if (exclusionList.includes(mesh.name)) {
			//@ts-ignore
			if (mesh.isMesh && mesh.material) {
				//@ts-ignore

				const mat = new THREE.MeshPhysicalMaterial({
					color: 0xffffff, // green
					metalness: 0.1, // a touch of metalness for shine
					roughness: 0.2, // lower roughness so it reflects less flatly
					clearcoat: 1.0,
					clearcoatRoughness: 0.05,
					ior: 1.4,
					transmission: 0, // no glass effect for now
					envMap: envMap,
					envMapIntensity: 0.05, // reduce this to avoid overpowering reflections
					transparent: false,
					opacity: 1,
					emissiveIntensity: 0.1,
				});
				mat.needsUpdate = true;
				//@ts-ignore
				mesh.material = mat;
				mat.lightMapIntensity = 0.0;
			}

			return;
		}

		//@ts-ignore
		if (mesh.isMesh && mesh.material) {
			//@ts-ignore
			if ("envMap" in mesh.material) {
				//@ts-ignore
				const mat = mesh.material as THREE.MeshPhysicalMaterial;

				// Enable transmission for refraction
				mat.transmission = 1.0;
				mat.ior = 1.5;
				mat.thickness = 0;

				// Glass appearance configs
				mat.metalness = 0.0;
				mat.roughness = 0.0; // should be zero for clear glass — increase slightly for frosted

				// Set env map for reflections/refractions
				mat.envMap = envMap;
				mat.envMapIntensity = 0;

				// Use base color from the texture map
				mat.map = mat.map;
				mat.color.set(0xffffff); // Important: keep color white so map colors show fully

				// Optional: emissive from the same map
				mat.emissiveMap = mat.map;
				mat.emissive.set(0xffffff);
				mat.emissiveIntensity = 0.05; // subtle glow
				mat.transparent = true;
				mat.opacity = 1.0;
				mat.needsUpdate = true;
			}
		}
	});
};

export function Model({ eyeId }: ModelProps) {
	const clock = useRef(new THREE.Clock()).current;

	const ref = useRef<THREE.Scene>(null);
	const blinkStateRef = useRef<BlinkState>(createBlinkState(clock));
	const { scene } = useGLTF("/witzo_remake.glb");
	const { viewport } = useThree();

	const eyeLRef = useRef<THREE.Object3D>(null);
	const eyeRRef = useRef<THREE.Object3D>(null);

	const [mouse, setMouse] = useState({ x: 0, y: 0 });

	scene.position.z = 5;

	useFrame(() => {
		if (ref.current) {
			const target = new THREE.Vector3(
				mouse.x * (viewport.width / 2) * 0.1,
				mouse.y * (viewport.height / 2) * 0.1,
				0.8,
			);
			ref.current.lookAt(target);
		}

		if (blinkStateRef.current) {
			if (blinkStateRef.current && eyeLRef.current && eyeRRef.current) {
				updateEyes(clock, eyeLRef.current, eyeRRef.current, blinkStateRef.current, 0.3);
			}
		}
	});

	//Cursor movement
	useEffect(() => {
		const handleMouseMove = (e: MouseEvent) => {
			let x = (e.clientX / window.innerWidth) * 2 - 1;
			let y = -(e.clientY / window.innerHeight) * 2 + 1;
			x *= -1;
			y *= -1;
			setMouse({ x, y });
		};

		window.addEventListener("mousemove", handleMouseMove);
		return () => window.removeEventListener("mousemove", handleMouseMove);
	}, []);

	const envMap = useLoader(RGBELoader, "/env.hdr");
	envMap.mapping = THREE.EquirectangularReflectionMapping;

	Material(scene, [eyeId.l, eyeId.r], envMap);

	scene.children.forEach((child) => {
		if (child.name === eyeId.l) {
			eyeLRef.current = child;
		}
		if (child.name === eyeId.r) {
			eyeRRef.current = child;
		}
	});

	return <primitive object={scene} scale={10} ref={ref} />;
}
