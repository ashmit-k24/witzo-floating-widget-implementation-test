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
/**
 * Generates a point cloud shaped like a capsule using hemispherical rings and a central cylindrical section.
 * Rings are aligned along the YZ plane, with poles on the X axis.
 *
 * @param radius Radius of the capsule's hemispherical ends and cylinder
 * @param halfSphereRingCount Number of rings per hemispherical end
 * @param cylinderLength Length of the cylindrical middle section (excluding hemispheres)
 * @param basePointsPerRing Number of points at the equator (other rings scale relative to this)
 * @param cylinderRingCount Number of rings along the cylinder (optional — defaults to auto calculation)
 * @returns positions array (flat number[])
 */
export function CapsuleRingsPointCloud(
	radius: number,
	halfSphereRingCount: number,
	cylinderLength: number,
	basePointsPerRing: number,
	cylinderRingCount?: number,
): number[] {
	const positions: number[] = [];

	const heightDelta = 0.7;

	const totalHeight = 2 * radius + cylinderLength;
	const cylinderStartX = -cylinderLength / 2;
	const cylinderEndX = cylinderLength / 2;

	// Top hemisphere
	for (let r = 0; r <= halfSphereRingCount; r++) {
		const theta = (r / halfSphereRingCount) * (Math.PI / 2); // 0 to π/2
		const ringRadius = radius * Math.sin(theta);
		const x = cylinderEndX + radius * Math.cos(theta);

		const relativeCircumference = ringRadius / radius;
		const pointsInRing = Math.max(6, Math.floor(basePointsPerRing * relativeCircumference));

		if (ringRadius < 0.0001) {
			positions.push(x, heightDelta, 0);
			continue;
		}

		for (let i = 0; i < pointsInRing; i++) {
			const phi = (i / pointsInRing) * 2 * Math.PI;
			const y = ringRadius * Math.cos(phi);
			const z = ringRadius * Math.sin(phi);
			positions.push(x, y + heightDelta, z);
		}
	}

	// Cylinder section
	const finalCylinderRingCount =
		cylinderRingCount !== undefined
			? cylinderRingCount
			: Math.max(2, Math.floor((cylinderLength / (radius * Math.PI)) * halfSphereRingCount));

	for (let r = 0; r <= finalCylinderRingCount; r++) {
		const x = cylinderStartX + (r / finalCylinderRingCount) * cylinderLength;
		const ringRadius = radius;

		const pointsInRing = basePointsPerRing;
		for (let i = 0; i < pointsInRing; i++) {
			const phi = (i / pointsInRing) * 2 * Math.PI;
			const y = ringRadius * Math.cos(phi);
			const z = ringRadius * Math.sin(phi);
			positions.push(x, y + heightDelta, z);
		}
	}

	// Bottom hemisphere
	for (let r = 0; r <= halfSphereRingCount; r++) {
		const theta = (r / halfSphereRingCount) * (Math.PI / 2);
		const ringRadius = radius * Math.sin(theta);
		const x = cylinderStartX - radius * Math.cos(theta);

		const relativeCircumference = ringRadius / radius;
		const pointsInRing = Math.max(6, Math.floor(basePointsPerRing * relativeCircumference));

		if (ringRadius < 0.0001) {
			positions.push(x, heightDelta, 0);
			continue;
		}

		for (let i = 0; i < pointsInRing; i++) {
			const phi = (i / pointsInRing) * 2 * Math.PI;
			const y = ringRadius * Math.cos(phi);
			const z = ringRadius * Math.sin(phi);
			positions.push(x, y + heightDelta, z);
		}
	}

	return positions;
}
