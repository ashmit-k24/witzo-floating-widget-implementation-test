"use client";
import { IMAGE_URLS } from "@/constants/images.constants";
import Image from "next/image";
import React from "react";
import { motion } from "framer-motion";

const containerVariants = {
	hidden: {},
	visible: {
		transition: {
			staggerChildren: 0.15,
		},
	},
};

const cardVariants = {
	hidden: { opacity: 0, y: 40 },
	visible: {
		opacity: 1,
		y: 0,
		transition: { duration: 0.6, ease: [0.22, 1, 0.36, 1] as const },
	},
};

const WhyChooseWitzo = () => {
	return (
		<section className="WhyChooseWitzo bg-[#F5F5F7] sec-padding">
			<div className="container">
				{/* Header */}
				<motion.div
					initial={{ opacity: 0, y: 30 }}
					whileInView={{ opacity: 1, y: 0 }}
					viewport={{ once: true, amount: 0.5 }}
					transition={{ duration: 0.7, ease: "easeOut" }}
					className="top-section max-w-[506px] mx-auto text-center mb-12"
				>
					<h2 className="section-title-h2 text-black">
						Why Choose <span className="text-gradient">Witzo</span>
					</h2>
					<p className="text-[#767676] mt-6 w-9/12 mx-auto">
						Benefits designed to provide a secure, scalable, and efficient AI experience.
					</p>
				</motion.div>

				{/* Cards Grid */}
				<motion.div
					className="cards-section grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6"
					variants={containerVariants}
					initial="hidden"
					whileInView="visible"
					viewport={{ once: true, amount: 0.2 }}
				>
					{/* Card 1 - Smart Automation */}
					<motion.div variants={cardVariants} className="bg-white rounded-xl p-6 text-center cursor-default">
						<div className="flex justify-center mb-4">
							<Image
								src={IMAGE_URLS.WHY_CHOOOSE_SMART_AUTOMATION}
								alt="Smart Automation"
								width={60}
								height={60}
								className="w-[60px] h-[60px] object-contain"
							/>
						</div>
						<h3 className="text-[22px] font-semibold text-black">
							<span className="bg-clip-text text-transparent bg-linear-to-r from-[#AD22B0] to-[#DE3B6C]">Smart</span>{" "}
							Automation
						</h3>
						<p className="text-[#767676] mt-3">
							Automates repetitive tasks and streamlines workflows to boost productivity.
						</p>
					</motion.div>

					{/* Card 2 - Customer Engagement */}
					<motion.div variants={cardVariants} className="bg-white rounded-xl p-6 text-left cursor-default">
						<div className="img-container mb-1">
							<Image
								src={IMAGE_URLS.WHY_CHOOOSE_CUSTOMER_ENGAGEMENT}
								alt="Customer Engagement"
								width={70}
								height={70}
							/>
						</div>
						<h4 className="text-[22px] font-semibold text-black mt-1">
							Customer
							<br /> Engagement
						</h4>
						<p className="text-[#767676] mt-3 w-11/12">
							Respond to visitor queries instantly and capture inquiries anytime.
						</p>
					</motion.div>

					{/* Card 3 - Cost-Effective */}
					<motion.div
						variants={cardVariants}
						className="bg-white rounded-xl p-6 text-center flex justify-center items-center cursor-default"
					>
						<div className="wrapper">
							<p className="text-[18px] font-semibold text-black mb-1">Cost-Effective</p>
							<div className="flex justify-center mb-3">
								<Image
									src={IMAGE_URLS.WHY_CHOOOSE_COST_EFFECTIVE_GROWTH}
									alt="Growth"
									width={160}
									height={160}
									className="w-[160px] object-contain"
								/>
							</div>
							<p className="text-[#767676] mt-3">
								Reduce support workload while improving response speed and efficiency.
							</p>
						</div>
					</motion.div>

					{/* Card 4 - Scalable */}
					<motion.div
						variants={cardVariants}
						className="bg-white flex items-center text-right rounded-xl p-6  cursor-default relative"
					>
						<div className="wrapper">
							<h4 className="text-[22px] font-semibold text-black mb-1">Scalable</h4>
							<Image
								src={IMAGE_URLS.WHY_CHOOOSE_SCALABLE_CUSTOMIZABLE}
								alt="Scalable"
								width={180}
								height={180}
								className="w-10/12 ml-auto"
							/>
							<p className="text-[#767676] mt-3">Customize your AI assistant to match your business needs.</p>
						</div>
					</motion.div>
				</motion.div>
			</div>
		</section>
	);
};

export default WhyChooseWitzo;
