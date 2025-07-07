import * as THREE from "three";

/**
 * Shooting star effect.
 * Particles near a moving theta band streak rapidly across the sphere.
 *
 * @param position  Particle's current position
 * @param origin    Sphere center
 * @param time      Elapsed time
 * @returns New position Vector3
 */
export const getShootingStarEffect = (position: THREE.Vector3, origin: THREE.Vector3, time: number) => {
	const dir = position.clone().sub(origin);
	const spherical = new THREE.Spherical().setFromVector3(dir);

	const shootingBandCenter = (time * 0.8) % (Math.PI * 2);
	const bandWidth = 0.25;

	// Compute angular distance to shooting band
	let thetaDistance = Math.abs(spherical.theta - shootingBandCenter);
	if (thetaDistance > Math.PI) thetaDistance = Math.abs(thetaDistance - Math.PI * 2);

	if (thetaDistance < bandWidth * 0.5) {
		// Within shooting band — move radially outward quickly
		spherical.radius += 3.0 * (1.0 - thetaDistance / (bandWidth * 0.5));
	} else {
		// Subtle breathing effect for idle particles
		const radialOffset = Math.sin(spherical.phi * 4 + time * 1.5) * 0.1;
		spherical.radius += radialOffset;
	}

	return origin.clone().add(new THREE.Vector3().setFromSpherical(spherical));
};
