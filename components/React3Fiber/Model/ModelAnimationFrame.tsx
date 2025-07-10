import { useFrame, useThree } from "@react-three/fiber";
import { RefObject, useEffect, useRef } from "react";
import * as THREE from "three";

const BLINK_DURATION = 0.3;
const getRandomBlinkInterval = () => 1 + Math.random() * 2.5;

interface BlinkState {
	blinkProgress: number;
	isBlinking: boolean;
	nextBlinkTime: number;
	blinkEndTime: number;
	blinkStartTime: number;
}

const createBlinkState = (clock: THREE.Clock): BlinkState => {
	const now = clock.getElapsedTime();
	return {
		isBlinking: false,
		blinkProgress: 0,
		nextBlinkTime: now + getRandomBlinkInterval(),
		blinkEndTime: 0,
		blinkStartTime: now,
	};
};

const updateEyes = (clock: THREE.Clock, eyeL: THREE.Object3D, eyeR: THREE.Object3D, state: BlinkState) => {
	const time = clock.getElapsedTime();

	if (!state.isBlinking && time >= state.nextBlinkTime) {
		state.isBlinking = true;
		state.blinkStartTime = time;
		state.blinkEndTime = time + BLINK_DURATION;
	}

	if (state.isBlinking && time >= state.blinkEndTime) {
		state.isBlinking = false;
		state.nextBlinkTime = time + getRandomBlinkInterval();
	}

	if (state.isBlinking) {
		const progress = (time - state.blinkStartTime) / (state.blinkEndTime - state.blinkStartTime);
		state.blinkProgress = progress;
	}

	const scaleY = state.isBlinking ? 0.03 * (1 - Math.sin(state.blinkProgress * Math.PI)) : 0.02;
	eyeL.scale.set(0.02, 0.1, scaleY);
	eyeR.scale.set(0.02, 0.1, scaleY);
};

function ModelAnimation({
	scene,
	eyeLRef,
	eyeRRef,
	clock,
}: {
	scene: THREE.Group;
	eyeLRef: RefObject<THREE.Object3D<THREE.Object3DEventMap> | null>;
	eyeRRef: RefObject<THREE.Object3D<THREE.Object3DEventMap> | null>;
	clock: THREE.Clock;
}) {
	const { viewport } = useThree();
	const targetRef = useRef(new THREE.Vector3());
	const lastTargetRef = useRef(new THREE.Vector3());
	const mouseRef = useRef({ x: 0, y: 0 });
	const blinkState = useRef(createBlinkState(clock));

	useEffect(() => {
		const onMouseMove = (e: MouseEvent) => {
			const x = (e.clientX / window.innerWidth) * 2 - 1;
			const y = -(e.clientY / window.innerHeight) * 2 + 1;
			mouseRef.current = { x: -x, y: -y };
		};
		window.addEventListener("mousemove", onMouseMove);
		return () => window.removeEventListener("mousemove", onMouseMove);
	}, []);

	useFrame(() => {
		targetRef.current.set(
			mouseRef.current.x * (viewport.width / 2) * 0.1,
			mouseRef.current.y * (viewport.height / 2) * 0.1,
			0.8,
		);

		if (targetRef.current.distanceToSquared(lastTargetRef.current) > 0.001) {
			scene.lookAt(targetRef.current);
			lastTargetRef.current.copy(targetRef.current);
		}

		if (eyeLRef.current && eyeRRef.current) {
			updateEyes(clock, eyeLRef.current, eyeRRef.current, blinkState.current);
		}
	});

	return null;
}

export { ModelAnimation };
