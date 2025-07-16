"use client";

import { useGLTF } from "@react-three/drei";
import { useLoader } from "@react-three/fiber";
import { useEffect, useRef } from "react";
import * as THREE from "three";
import type { GLTF } from "three-stdlib";
import { RGBELoader } from "three-stdlib";
import { ModelAnimation } from "./ModelAnimationFrame";

export interface ModelProps {
	eyeId: EyeID;
	isVisible: boolean;
}

export type EyeID = { l: string; r: string };

const applyMaterials = (scene: THREE.Group, exclude: string[], envMap: THREE.Texture) => {
	scene.traverse((child) => {
		if (!(child instanceof THREE.Mesh)) return;

		const mesh = child as THREE.Mesh;
		const material = mesh.material;
		if (Array.isArray(material)) return;

		if (exclude.includes(mesh.name)) {
			const eyeMaterial = new THREE.MeshPhysicalMaterial({
				color: 0xffffff,
				metalness: 0,
				roughness: 0.2,
				clearcoat: 1,
				clearcoatRoughness: 0.05,
				ior: 1.4,
				transmission: 0,
				envMap: envMap,
				envMapIntensity: 0.1,
				emissive: 0xffffff,
				emissiveIntensity: 1,
			});

			mesh.material = eyeMaterial;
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
	const envMap = useLoader(RGBELoader, "/env.hdr");

	const clock = useRef(new THREE.Clock()).current;
	const eyeLRef = useRef<THREE.Object3D>(null);
	const eyeRRef = useRef<THREE.Object3D>(null);

	useEffect(() => {
		scene.position.z = 5;
		scene.position.y = 0.3;
		scene.scale.set(-9.5, 9.5, 9.5);

		scene.traverse((child) => {
			if (child.name === eyeId.l) eyeLRef.current = child;
			if (child.name === eyeId.r) eyeRRef.current = child;
		});

		envMap.mapping = THREE.EquirectangularReflectionMapping;
		applyMaterials(scene, [eyeId.l, eyeId.r], envMap);
	}, [scene, envMap, eyeId]);

	return (
		<>
			{isVisible && (
				<>
					<primitive object={scene} />
					<ModelAnimation scene={scene} eyeLRef={eyeLRef} eyeRRef={eyeRRef} clock={clock} />
					{/* <EffectComposer enabled={isVisible}>
						<Bloom intensity={0.6} luminanceThreshold={0.1} luminanceSmoothing={0.5} enabled={isVisible} />
					</EffectComposer> */}
				</>
			)}
		</>
	);
}

useGLTF.preload("/witzo_remake.glb");
