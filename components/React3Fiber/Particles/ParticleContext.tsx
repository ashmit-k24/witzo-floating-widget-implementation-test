import { createContext, useContext } from "react";
import * as THREE from "three";

export interface ParticlesContextType {
	pointsRef: React.RefObject<THREE.Points>;
	geometryRef: React.RefObject<THREE.BufferGeometry>;
}

export const ParticlesContext = createContext<ParticlesContextType | null>(null);

export const useParticlesContext = () => {
	const context = useContext(ParticlesContext);
	if (!context) {
		throw new Error("useParticlesContext must be used within a <Particles>");
	}
	return context;
};
