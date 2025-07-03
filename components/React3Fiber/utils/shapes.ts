/**
 *
 * @param minRadius the minimum Radius from which particles are avaibale
 * @param maxRadius then maximum Radius from which particles are available
 * @returns positions
 */
export function SphericalPoints(minRadius: number, maxRadius: number): number[] {
	const positions = [];

	for (let i = 0; i < 1000; i++) {
		const radius = Math.random() * (maxRadius - minRadius) + minRadius;
		const theta = Math.random() * 2 * Math.PI;
		const phi = Math.acos(2 * Math.random() - 1);

		const x = radius * Math.sin(phi) * Math.cos(theta);
		const y = radius * Math.sin(phi) * Math.sin(theta);
		const z = radius * Math.cos(phi);
		positions.push(x, y, z);
	}

	return positions;
}
