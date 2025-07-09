import * as THREE from "three";

/**
 * XZ-plane circular orbit with distance-based speed.
 * Particles orbit the Y-axis, speed depending on their XZ-plane distance from Y-axis.
 *
 * @param position  Particle's current position
 * @param origin    Sphere center
 * @param time      Elapsed time
 * @returns New position Vector3
 */
export const getDistanceBasedCircularSwarmEffect = (position: THREE.Vector3, origin: THREE.Vector3, time: number) => {
	const dir = position.clone().sub(origin);
	const spherical = new THREE.Spherical().setFromVector3(dir);

	const baseSpeed = 1.5; // base orbit speed factor

	// Compute XZ-plane distance factor (sin(phi))
	const distanceFactor = Math.sin(spherical.phi); // 0 at poles, 1 at equator

	// Apply speed based on XZ distance
	spherical.theta += baseSpeed * distanceFactor * 0.016; // assuming ~60fps

	// No radius or phi change — shape preserved
	return origin.clone().add(new THREE.Vector3().setFromSpherical(spherical));
};
