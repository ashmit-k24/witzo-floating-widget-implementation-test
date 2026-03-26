"use client";

import Image from "next/image";
import React, { useRef } from "react";

const BRAND_GRADIENT = "linear-gradient(90deg, #7A09F9 0.35%, #F3464B 100%)";

const CustomerService = () => {
	const targetRef = useRef<HTMLDivElement | null>(null);

	return (
		<section className="CustomerService sec-padding relative pb-38">
			<div className="container">
				<div className="top-section max-w-[774px] mx-auto text-center">
					<h2 className="section-title-h2">
						AI agents that go
						<br />
						<span className="text-gradient">beyond basic chat</span>
					</h2>
					<p className="text-[#767676] mt-7.5 w-8/12 mx-auto">
						Witzo AI chat agent will handle customer queries effortlessly while ensuring accurate, personalized, and
						efficient responses every time.
					</p>
				</div>

				<div className="img-container max-w-[780px] mx-auto">
					<Image
						src={"/assets/hero-section/customer-service.webp"}
						width={1200}
						height={1200}
						alt="Customer Service"
						className="mx-auto mt-20"
					/>
				</div>

				<div className="cards-section grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 lg:gap-10 mt-20 max-w-[1280px] mx-auto">
					<div className="card flex flex-col">
						<div className="h-[2px] w-full" style={{ background: BRAND_GRADIENT }} />
						<h3 className="text-[22px] font-medium text-black mt-5 mb-2.5">Lead Capture</h3>
						<p className="text-[#8B8B8B] text-[16px] leading-[1.6]">
							Collect visitor information directly from conversations.
						</p>
					</div>

					<div className="card flex flex-col">
						<div className="h-[2px] w-full" style={{ background: BRAND_GRADIENT }} />
						<h3 className="text-[22px] font-medium text-[#1A1A1A] mt-6 mb-3">Human-Like </h3>
						<p className="text-[#8B8B8B] text-[16px] leading-[1.6]">
							Provide personalised responses that make every customer feel heard and valued.
						</p>
					</div>

					<div className="card flex flex-col">
						<div className="h-[2px] w-full" style={{ background: BRAND_GRADIENT }} />
						<h3 className="text-[22px] font-medium text-[#1A1A1A] mt-6 mb-3">Instant Responses</h3>
						<p className="text-[#8B8B8B] text-[16px] leading-[1.6]">
							Answer customer queries instantly with accurate, context-aware responses-24/7.
						</p>
					</div>

					<div className="card flex flex-col">
						<div className="h-[2px] w-full" style={{ background: BRAND_GRADIENT }} />
						<h3 className="text-[22px] font-medium text-[#1A1A1A] mt-6 mb-3">Book Meetings</h3>
						<p className="text-[#8B8B8B] text-[16px] leading-[1.6]">
							Let customers schedule meetings or appointments directly within the chat easily.
						</p>
					</div>
				</div>

				<div ref={targetRef} className="target-create-acc-cta mt-16 flex h-[46px] w-full items-center justify-center" />
			</div>
		</section>
	);
};

export default CustomerService;
