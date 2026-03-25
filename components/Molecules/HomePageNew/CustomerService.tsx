import Image from "next/image";
import React from "react";

const BRAND_GRADIENT = "linear-gradient(90deg, #7A09F9 0.35%, #F3464B 100%)";

const CustomerService = () => {
	return (
		<section className="CustomerService sec-padding">
			<div className="container">
				<div className="top-section max-w-[774px] mx-auto text-center">
					<h2 className="section-title-h2">
						Customer Service AI Agents
						<br />
						That Go <span className="text-gradient">Beyond Basic Chat</span>
					</h2>
					<p className="text-[#767676] mt-7.5 w-8/12 mx-auto">
						Witzo AI agents help your team handle customer interactions efficiently and accurately.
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
					{/* Card 1 */}
					<div className="card flex flex-col">
						<div className="h-[2px] w-full" style={{ background: BRAND_GRADIENT }} />
						<h3 className="text-[22px] font-medium text-black mt-5 mb-2.5">Lead Capture</h3>
						<p className="text-[#8B8B8B] text-[16px] leading-[1.6]">
							Collect visitor information directly from conversations.
						</p>
					</div>

					{/* Card 2 */}
					<div className="card flex flex-col">
						<div className="h-[2px] w-full" style={{ background: BRAND_GRADIENT }} />
						<h3 className="text-[22px] font-medium text-[#1A1A1A] mt-6 mb-3">Smart Human Handoff</h3>
						<p className="text-[#8B8B8B] text-[16px] leading-[1.6]">
							Transfer complex queries to your team with full conversation context.
						</p>
					</div>

					{/* Card 3 */}
					<div className="card flex flex-col">
						<div className="h-[2px] w-full" style={{ background: BRAND_GRADIENT }} />
						<h3 className="text-[22px] font-medium text-[#1A1A1A] mt-6 mb-3">FAQ Automation</h3>
						<p className="text-[#8B8B8B] text-[16px] leading-[1.6]">
							Answer common questions instantly using your trained website content.
						</p>
					</div>

					{/* Card 4 */}
					<div className="card flex flex-col">
						<div className="h-[2px] w-full" style={{ background: BRAND_GRADIENT }} />
						<h3 className="text-[22px] font-medium text-[#1A1A1A] mt-6 mb-3">Context-Aware Responses</h3>
						<p className="text-[#8B8B8B] text-[16px] leading-[1.6]">
							Provide accurate answers based on your website pages and uploaded documents.
						</p>
					</div>
				</div>
			</div>
		</section>
	);
};

export default CustomerService;
