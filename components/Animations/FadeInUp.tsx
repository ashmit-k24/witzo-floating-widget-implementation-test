"use client";

import { useFadeInUp } from "@/hooks/useFadeInUp";
import { motion } from "framer-motion";
import React from "react";

interface FadeInUpProps {
	children: React.ReactNode;
	className?: string;
	delay?: number;
	threshold?: number;
}

const FadeInUp: React.FC<FadeInUpProps> = ({ children, className, delay = 0.3, threshold = 0.1 }) => {
	const animation = useFadeInUp(threshold, delay);

	return (
		<motion.div
			ref={animation.ref}
			initial={animation.initial}
			animate={animation.animate}
			variants={animation.variants}
			className={className}
			transition={{ delay }}
		>
			{children}
		</motion.div>
	);
};

export default FadeInUp;
