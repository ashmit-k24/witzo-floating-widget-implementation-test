import * as THREE from "three";

/**
 * Creates a traveling spiral pulse over a sphere's surface.
 * Only particles near the moving spiral path are displaced tangentially (around theta).
 * The rest remain perfectly stationary, preserving the spherical shape.
 *
 * @param position Particle's current position
 * @param origin Sphere center
 * @param time Elapsed time (from useFrame)
 * @param angleAmplitude Max angular displacement (in radians)
 * @param spiralSpeed How fast the spiral winds around the sphere
 * @param spiralDensity How tightly the spiral wraps around (higher = tighter)
 * @param pulseWidth Angular width of the active spiral band (in radians)
 * @param phaseOffset Optional per-particle phase offset
 * @returns New position Vector3 (on the sphere)
 */
export const getSurfaceSpiralPulseEffect = (
	position: THREE.Vector3,
	origin: THREE.Vector3,
	time: number,
	angleAmplitude = 0.04,
	spiralSpeed = 2.0,
	spiralDensity = 10.0,
	pulseWidth = 0.35,
	phaseOffset = 0,
) => {
	const dir = position.clone().sub(origin);
	const distance = dir.length();
	if (distance === 0) return position;

	const spherical = new THREE.Spherical();
	spherical.setFromVector3(dir);

	// Compute current spiral's phase position at this time
	const spiralCenterTheta = (spherical.phi * spiralDensity + time * spiralSpeed) % (Math.PI * 2);

	// Compute distance between particle's theta and spiral center at this phi
	let thetaDistance = Math.abs(spherical.theta - spiralCenterTheta);

	// Wrap around if distance > PI (since angles are circular)
	if (thetaDistance > Math.PI) {
		thetaDistance = Math.abs(thetaDistance - Math.PI * 2);
	}

	// If within active spiral region
	if (thetaDistance < pulseWidth * 0.5) {
		const intensity = Math.sin((thetaDistance / pulseWidth) * Math.PI + phaseOffset);
		spherical.theta += intensity * angleAmplitude;
	}

	// Compute new position (preserving radius)
	const newPos = origin.clone().add(new THREE.Vector3().setFromSpherical(spherical));
	return newPos;
};
