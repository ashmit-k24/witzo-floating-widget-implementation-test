import { Vector3 } from "@react-three/fiber";

import * as THREE from "three";

/**
 * Moves a particle tangentially along the surface — preserving shape and size.
 * Generates a wave-like motion by modifying angular position while keeping distance from origin constant.
 *
 * @param position Current position of the particle
 * @param origin Central origin point
 * @param time Elapsed time (from useFrame)
 * @param angleAmplitude Max angular displacement in radians
 * @param waveFrequency Frequency of oscillation
 * @returns Updated position Vector3
 */
export const getSurfaceWaveTangentialPosition = (
	position: THREE.Vector3,
	origin: THREE.Vector3,
	time: number,
	angleAmplitude = 0.05, // radians
	waveFrequency = 2,
) => {
	const dir = position.clone().sub(origin);
	const distance = dir.length();

	if (distance === 0) return position; // don't touch origin point

	// Convert to spherical coordinates
	const spherical = new THREE.Spherical();
	spherical.setFromVector3(dir);

	// Apply smooth angular offset along theta (azimuthal) and/or phi (polar) for wave-like motion
	spherical.theta += Math.sin(time * waveFrequency + spherical.phi * 3.0) * angleAmplitude;

	// Recompute new position while keeping radius constant
	const newPos = origin.clone().add(new THREE.Vector3().setFromSpherical(spherical));

	return newPos;
};
