import * as THREE from "three";

export const getPulseBandPosition = (
	position: THREE.Vector3,
	origin: THREE.Vector3,
	time: number,
	pulseStrength = 0.05,
	frequency = 3.0,
) => {
	const dir = position.clone().sub(origin);
	const distance = dir.length();
	if (distance === 0) return position;

	const spherical = new THREE.Spherical();
	spherical.setFromVector3(dir);

	const bandOffset = Math.sin(time * frequency + spherical.phi * 8.0) * pulseStrength;

	spherical.radius += bandOffset; // expand/shrink along surface normal

	const newPos = origin.clone().add(new THREE.Vector3().setFromSpherical(spherical));
	return newPos;
};
