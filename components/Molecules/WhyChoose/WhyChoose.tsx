import { IMAGE_URLS } from "@/constants/images.constants";
import Image from "next/image";
import React from "react";

export default function WhyChoose() {
	return (
		<section className="sec-padding why-choose">
			<div className="container">
				<h2 className="section-title-h2 text-center mb-20">Why Choose Witzo for AI Chat Agent Development?</h2>

				<div className="grid grid-cols-3">
					<div className="col">
						<div className="why-choose-card text-center">
							<Image
								src={IMAGE_URLS.AUTOMATE_REPETITIVE_TASKS}
								height={47}
								className="h-[47px] w-[47px] mx-auto object-contain"
								width={47}
								alt=""
							/>
							<h3 className="text-[20px] text-midnightBlue font-bold">Saves 70% support expenses</h3>
							<p>
								With Witzo’s AI chat agents, your business can save up to 70% of support expenses without compromising
								the customer service quality or increasing your team’s workload.
							</p>
						</div>
					</div>
					<div className="col"></div>
					<div className="col"></div>
				</div>
			</div>
		</section>
	);
}
