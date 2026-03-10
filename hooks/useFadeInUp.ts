import { useInView, Variants } from "framer-motion";
import { useRef } from "react";

export function useFadeInUp(threshold = 0.1, delay = 0) {
	const ref = useRef(null);
	const isInView = useInView(ref, { once: true, amount: threshold });

	const variants: Variants = {
		hidden: { opacity: 0, y: 20, filter: "blur(5px)" },
		visible: {
			opacity: 1,
			y: 0,
			filter: "blur(0px)",
			transition: {
				duration: 1.2,
				ease: [0.16, 1, 0.3, 1], // expo-out feel
				delay: delay,
			},
		},
	};

	return {
		ref,
		initial: "hidden" as const,
		animate: isInView ? "visible" : ("hidden" as const),
		variants,
	};
}
