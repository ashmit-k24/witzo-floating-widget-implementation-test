"use client";

import React from "react";

function formatDate(dateString: string) {
	const date = new Date(dateString);
	if (Number.isNaN(date.getTime())) return "-";
	return date.toLocaleDateString(undefined, {
		month: "short",
		day: "numeric",
	});
}

interface ActivityPoint {
	date: string;
	totalEvents: number;
}

interface AreaActivityChartProps {
	data: ActivityPoint[];
}

export default function AreaActivityChart({ data }: AreaActivityChartProps) {
	const chartHeight = 200;
	const chartWidth = 900;
	const padding = { top: 20, right: 30, bottom: 40, left: 50 };

	const maxValue = Math.max(200, ...data.map((d) => d.totalEvents * 1.2));
	const gridLines = [0, 50, 100, 150, 200];

	const getY = (value: number) => {
		return chartHeight - (value / maxValue) * (chartHeight - padding.top - padding.bottom) - padding.bottom;
	};

	const getX = (index: number) => {
		return (index / Math.max(1, data.length - 1)) * (chartWidth - padding.left - padding.right) + padding.left;
	};

	// Create a smooth path using Cubic Bezier
	const points = data.map((d, i) => ({ x: getX(i), y: getY(d.totalEvents) }));

	let pathData = "";
	if (points.length > 0) {
		pathData = `M ${points[0].x} ${points[0].y}`;
		for (let i = 0; i < points.length - 1; i++) {
			const p0 = points[i];
			const p1 = points[i + 1];
			const midX = (p0.x + p1.x) / 2;
			pathData += ` C ${midX} ${p0.y}, ${midX} ${p1.y}, ${p1.x} ${p1.y}`;
		}
	}

	const areaData = pathData
		? `${pathData} L ${points[points.length - 1].x} ${chartHeight - padding.bottom} L ${points[0].x} ${
				chartHeight - padding.bottom
			} Z`
		: "";

	return (
		<div className="w-full mt-6 h-[280px] overflow-hidden">
			<svg
				viewBox={`0 0 ${chartWidth} ${chartHeight}`}
				className="w-full h-full overflow-visible"
				preserveAspectRatio="none"
			>
				<defs>
					<linearGradient id="chartGradient" x1="0" y1="0" x2="0" y2="1">
						<stop offset="0%" stopColor="#8280FF" stopOpacity="0.4" />
						<stop offset="100%" stopColor="#8280FF" stopOpacity="0" />
					</linearGradient>
					<filter id="lineGlow" x="-20%" y="-20%" width="140%" height="140%">
						<feGaussianBlur stdDeviation="3" result="blur" />
						<feMerge>
							<feMergeNode in="blur" />
							<feMergeNode in="SourceGraphic" />
						</feMerge>
					</filter>
				</defs>

				{/* Grid Lines */}
				{gridLines.map((val) => (
					<g key={val} className="opacity-40 dark:opacity-60 transition-opacity">
						<line
							x1={padding.left}
							y1={getY(val)}
							x2={chartWidth - padding.right}
							y2={getY(val)}
							stroke="currentColor"
							strokeWidth="0.5"
							className="text-[#222222] dark:text-white"
						/>
						<text
							x={padding.left - 15}
							y={getY(val)}
							textAnchor="end"
							fontSize="11"
							className="fill-[#222222] dark:fill-white font-medium"
							dominantBaseline="middle"
						>
							{val}
						</text>
					</g>
				))}

				{/* Area Fill */}
				{areaData && (
					<path d={areaData} fill="url(#chartGradient)" className="transition-all duration-500 ease-in-out" />
				)}

				{/* Line */}
				{pathData && (
					<path
						d={pathData}
						fill="none"
						stroke="#CCA1FF"
						strokeWidth="1.5"
						strokeLinecap="round"
						strokeLinejoin="round"
						filter="url(#lineGlow)"
						className="transition-all duration-500 ease-in-out"
					/>
				)}

				{/* X Axis Labels */}
				{data.map((d, i) => (
					<text
						key={d.date}
						x={getX(i)}
						y={chartHeight - 5}
						textAnchor="middle"
						fontSize="11"
						className="fill-[#222222] dark:fill-white font-medium capitalize"
					>
						{formatDate(d.date)}
					</text>
				))}
			</svg>
		</div>
	);
}
