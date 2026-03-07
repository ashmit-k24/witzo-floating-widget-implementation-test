import { IMAGE_URLS } from "@/constants/images.constants";
import React from "react";
import StepLogoMarquee from "../Dashboard/StepLogoMarquee";
import Image from "next/image";

const DashboardImage3 = () => {
	return (
		<>
			<style>{`
        @keyframes di1-fade-up {
          0% { opacity: 0; transform: translateY(12px); }
          100% { opacity: 1; transform: translateY(0); }
        }
        @keyframes di1-pulse {
          0%, 100% { transform: scale(1); opacity: 0.72; }
          50% { transform: scale(1.06); opacity: 1; }
        }
        @keyframes ring-scale-rotate {
          0% { transform: scale(0.95) rotate(0deg); }
          50% { transform: scale(1) rotate(180deg); }
          100% { transform: scale(0.95) rotate(360deg); }
        }
        @keyframes float-rotate {
          0% { transform: translateY(0px) scale(0.98); opacity: 0.7; }
          50% { transform: translateY(-8px) scale(1); opacity: 0.9;  }
          100% { transform: translateY(0px) scale(0.98); opacity: 0.7; }
        }
        .di1-anim-in { animation: di1-fade-up 1500ms cubic-bezier(.2,.8,.2,1) both; }
        .di1-pulse { animation: di1-pulse 1500ms ease-in-out infinite; }
        .ring-scale-rotate { animation: ring-scale-rotate 3s ease-in-out infinite; }
        .float-rotate { animation: float-rotate 6s ease-in-out infinite; }
      `}</style>
			<section className="DashboardImage3 relative h-[80vh] xl:h-full">
				<Image
					src={IMAGE_URLS.DASHBOARD_BG_ELEMENT}
					alt="Dashboard Background"
					fill
					priority
					className="object-cover"
				/>
				<Image
					src={IMAGE_URLS.DASHBOARD_STEP_BG_ELEMENT}
					alt="Dashboard Background"
					fill
					priority
					className="float-rotate object-cover z-10 opacity-80"
				/>
				<div className=" flex flex-col items-center justify-center py-8 top-[20%] xl:top-[50%] xl:-translate-y-[55%] relative">
					<h6 className="text-[24px] font-medium text-white">Set Up Witzo on Your Platform</h6>
					<StepLogoMarquee />
				</div>
			</section>
		</>
	);
};

export default DashboardImage3;
