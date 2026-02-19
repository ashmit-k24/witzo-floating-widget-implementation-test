import React from "react";
import Image from "next/image";
import Marquee from "react-fast-marquee";

export default function logoMarquee() {
	return (
		<div>
			<div className="flex brand_logo_marquee mt-5 lg:mt-10">
				<Marquee speed={50} autoFill gradient pauseOnHover></Marquee>
			</div>
		</div>
	);
}
