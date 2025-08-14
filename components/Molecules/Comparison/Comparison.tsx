"use client";
import { IMAGE_URLS } from "@/constants/images.constants";
import Image from "next/image";
import React from "react";

export default function Comparison() {
	// Define feature labels
	const features = [
		"Custom AI Strategy per Client",
		"End-to-End Support",
		"Product Demo Access",
		"Cross-Industry Agent Expertise",
		"Real-Time Data + Integration Focus",
	];

	// Manually specify yes/no values for each feature (true = Yes, false = No)
	const ourData = [true, true, true, true, true];
	const inoruData = [false, false, false, true, false];
	const bluebashData = [true, true, false, false, false];
	const ampcomeData = [true, false, false, false, true];

	// Renders the icon based on the boolean value
	const renderIcon = (value: boolean) =>
		value ? (
			<span
				className={
					"w-5 h-5 lg:w-7 lg:h-7 rounded-full flex items-center justify-center " +
					"text-white text-[14px] lg:text-[18px] font-bold " +
					"bg-[linear-gradient(135deg,#F9DAC3_0%,#FE4D3A_28.89%,#BD23A1_62.71%,#7908FB_100.44%,#471791_129.71%)]"
				}
			>
				✓
			</span>
		) : (
			<Image
				src={IMAGE_URLS.VECTORNO}
				height={24}
				width={24}
				className="object-contain w-5 h-5 lg:w-7 lg:h-7 "
				alt="No icon"
			/>
		);

	// Renders the text based on the boolean value
	const renderText = (value: boolean) => (
		<span className={`text-[20px] font-medium ${value ? "text-[#01091a]" : "text-[#9e9e9e]"}`}>
			{value ? "Yes" : "No"}
		</span>
	);

	return (
		<section className="sec-padding lg:!pt-0">
			<div className="container">
				<p
					className={
						"text-base font-semibold bg-clip-text uppercase text-center text-transparent " +
						"bg-[linear-gradient(0deg,#F9DAC3_-5.59%,#FE4D3A_28.89%,#BD23A1_62.71%,#7908FB_100.44%,#471791_129.71%)]"
					}
				>
					Comparison
				</p>
				<h2 className="section-title-h2 text-center mt-3">What Makes Our AI Agents Different?</h2>

				<div className="mx-auto overflow-x-auto overscroll-x-auto px-4">
					<div className="flex  flex-col">
						{/* Header Row */}
						<div className="inline-grid gap-8 md:gap-0 grid-cols-[35%_20%_15%_15%_15%] min-w-max mt-10 lg:mt-20 items-center">
							<div className="">
								<p className="text-[16px] md:text-[20px] lg:text-[24px] text-center font-semibold">Feature / USP</p>
							</div>
							<div>
								<Image
									className="mx-auto w-[90px] md:w-[140px] -ml-1.5 md:ml-0"
									src={IMAGE_URLS.COMPARISON_LOGO}
									height={48}
									width={140}
									alt="Our Logo"
								/>
							</div>
							<div>
								<p className="text-[16px] md:text-[20px] lg:text-[24px] text-center md:text-center font-semibold">
									Inoru
								</p>
							</div>
							<div>
								<p className="text-[16px] md:text-[20px] lg:text-[24px] text-center md:text-center font-semibold">
									Bluebash
								</p>
							</div>
							<div>
								<p className="text-[16px] md:text-[20px] lg:text-[24px] text-center md:text-center font-semibold">
									Ampcome
								</p>
							</div>
						</div>

						{/* Data Rows */}
						<div className="inline-grid grid-cols-[29%_20%_17%_17%_17%] md:grid-cols-[35%_20%_15%_15%_15%] min-w-max border border-[#D7D7D7] rounded-3xl mt-5 items-center">
							{features.map((feature, i) => (
								<React.Fragment key={feature}>
									{/* Feature Label */}
									<div
										className={` h-[80px] lg:h-[90px] flex items-center px-3 md:px-7 lg:px-10 { font-medium text-base md:text-[18px] lg:text-[20px] text-[#222222] ${
											i < features.length - 1 ? "border-r border-b border-[#D7D7D7]" : "border-r"
										}`}
									>
										{feature}
									</div>
									{/* Our Data */}
									<div
										className={` h-[80px] lg:h-[90px] flex justify-center items-center px-0 md:px-0 gap-2 md:gap-3 { ${
											i < features.length - 1 ? "border-r border-b border-[#D7D7D7]" : "border-r border-[#D7D7D7]"
										}`}
									>
										{renderIcon(ourData[i])}
										{renderText(ourData[i])}
									</div>
									{/* Inoru Data */}
									<div
										className={` h-[80px] lg:h-[90px] flex justify-center items-center px-5 md:px-0 gap-2 md:gap-3 { ${
											i < features.length - 1 ? "border-r border-b border-[#D7D7D7]" : "border-r border-[#D7D7D7]"
										}`}
									>
										{renderIcon(inoruData[i])}
										{renderText(inoruData[i])}
									</div>
									{/* Bluebash Data */}
									<div
										className={` h-[80px] lg:h-[90px] flex justify-center items-center px-5 md:px-0 gap-2 md:gap-3 { ${
											i < features.length - 1 ? "border-r border-b border-[#D7D7D7]" : "border-r border-[#D7D7D7]"
										}`}
									>
										{renderIcon(bluebashData[i])}
										{renderText(bluebashData[i])}
									</div>
									{/* Ampcome Data */}
									<div
										className={` h-[80px] lg:h-[90px] flex justify-center items-center px-5 md:px-0 gap-2 md:gap-3 { ${
											i < features.length - 1 ? "border-b border-[#D7D7D7]" : ""
										}`}
									>
										{renderIcon(ampcomeData[i])}
										{renderText(ampcomeData[i])}
									</div>
								</React.Fragment>
							))}
						</div>
					</div>
				</div>
			</div>
		</section>
	);
}
