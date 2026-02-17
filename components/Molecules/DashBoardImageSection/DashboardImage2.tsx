import { IMAGE_URLS } from "@/constants/images.constants";
import Image from "next/image";
import React from "react";

const DashboardImage2 = () => {
	return (
		<div className="DashboardImage2 relative w-full h-full min-h-[720px] overflow-hidden">
			<Image src={IMAGE_URLS.DASHBOARD_BG_ELEMENT} alt="Dashboard Background" fill priority className="object-cover" />
		</div>
	);
};

export default DashboardImage2;
