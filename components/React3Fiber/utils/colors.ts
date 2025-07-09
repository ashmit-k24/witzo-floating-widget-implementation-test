import * as THREE from "three";

/**
 * Generates per-particle color — all purple.
 *
 * @param particles Float32Array of positions [x, y, z, ...]
 * @returns         Float32Array of RGB colors [r, g, b, ...]
 */
export function generateGradientColors(particles: Float32Array): Float32Array {
	const colors = new Float32Array(particles.length);

	const color = new THREE.Color(0.9, 0.3, 0.9); // bright magenta-like purple

	for (let i = 0; i < particles.length; i += 3) {
		colors[i] = color.r;
		colors[i + 1] = color.g;
		colors[i + 2] = color.b;
	}

	return colors;
}
