/**
 * Generates uniformly distributed points within a spherical shell.
 *
 * @param minRadius - Inner radius of the shell
 * @param maxRadius - Outer radius of the shell
 * @param pointCount - Number of random points to generate (default: 1000)
 * @returns Flat array of [x, y, z] coordinates
 */
export function SphericalPoints(minRadius: number, maxRadius: number, pointCount = 1000): number[] {
	const positions: number[] = [];

	for (let i = 0; i < pointCount; i++) {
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

/**
 * Generates a capsule-shaped point cloud via hemispherical rings and a central cylinder.
 * Rings are aligned along the X axis, centered at the origin by default.
 *
 * @param radius - Radius of the hemispherical ends and cylinder
 * @param halfSphereRingCount - Number of latitude rings per hemisphere
 * @param cylinderLength - Length of the cylindrical section (excluding hemispheres)
 * @param basePointsPerRing - Number of points around the equatorial ring
 * @param cylinderRingCount - Optional number of rings along the cylinder; auto-calculated if omitted
 * @param heightOffset - Vertical offset applied to all points (default: 0)
 * @returns Flat array of [x, y, z] coordinates
 */
export function CapsuleRingsPointCloud(
	radius: number,
	halfSphereRingCount: number,
	cylinderLength: number,
	basePointsPerRing: number,
	cylinderRingCount?: number,
	heightOffset = 0.5,
): number[] {
	const positions: number[] = [];

	const cylCount =
		cylinderRingCount ?? Math.max(2, Math.floor((cylinderLength / (Math.PI * radius)) * halfSphereRingCount));

	const cylStartX = -cylinderLength / 2;
	const cylEndX = cylinderLength / 2;

	// Top hemisphere
	for (let ring = 0; ring <= halfSphereRingCount; ring++) {
		const theta = (ring / halfSphereRingCount) * (Math.PI / 2);
		const ringRadius = radius * Math.sin(theta);
		const x = cylEndX + radius * Math.cos(theta);

		const pointsInRing = Math.max(6, Math.floor(basePointsPerRing * (ringRadius / radius)));

		if (ringRadius < Number.EPSILON) {
			positions.push(x, heightOffset, 0);
		} else {
			for (let i = 0; i < pointsInRing; i++) {
				const phi = (i / pointsInRing) * 2 * Math.PI;
				const y = ringRadius * Math.cos(phi) + heightOffset;
				const z = ringRadius * Math.sin(phi);
				positions.push(x, y, z);
			}
		}
	}

	// Cylinder
	for (let ring = 0; ring <= cylCount; ring++) {
		const x = cylStartX + (ring / cylCount) * cylinderLength;
		for (let i = 0; i < basePointsPerRing; i++) {
			const phi = (i / basePointsPerRing) * 2 * Math.PI;
			const y = radius * Math.cos(phi) + heightOffset;
			const z = radius * Math.sin(phi);
			positions.push(x, y, z);
		}
	}

	// Bottom hemisphere
	for (let ring = 0; ring <= halfSphereRingCount; ring++) {
		const theta = (ring / halfSphereRingCount) * (Math.PI / 2);
		const ringRadius = radius * Math.sin(theta);
		const x = cylStartX - radius * Math.cos(theta);

		const pointsInRing = Math.max(6, Math.floor(basePointsPerRing * (ringRadius / radius)));

		if (ringRadius < Number.EPSILON) {
			positions.push(x, heightOffset, 0);
		} else {
			for (let i = 0; i < pointsInRing; i++) {
				const phi = (i / pointsInRing) * 2 * Math.PI;
				const y = ringRadius * Math.cos(phi) + heightOffset;
				const z = ringRadius * Math.sin(phi);
				positions.push(x, y, z);
			}
		}
	}

	return positions;
}
