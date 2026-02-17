import { IMAGE_URLS } from "@/constants/images.constants";
import { Upload, X } from "lucide-react";
import Image from "next/image";

export default function DashboardImage1() {
	return (
		<div className="DashboardImage1 relative w-full h-full min-h-[720px] overflow-hidden">
			<style>{`
        @keyframes di1-fade-up {
          0% { opacity: 0; transform: translateY(12px); }
          100% { opacity: 1; transform: translateY(0); }
        }
        .di1-anim-in { animation: di1-fade-up 1500ms cubic-bezier(.2,.8,.2,1) both; }
      `}</style>

			<Image src={IMAGE_URLS.DASHBOARD_BG_ELEMENT} alt="Dashboard Background" fill priority className="object-cover" />

			<div className="absolute right-10 top-8 di1-anim-in" style={{ animationDelay: "250ms" }}>
				<button
					type="button"
					className="bg-[radial-gradient(109.91%_109.91%_at_64.53%_116.38%,_#CBB0CC_0%,_#FFF2FF_94.23%),linear-gradient(0deg,_#000000,_#000000)] backdrop-blur rounded-[10px] px-3 py-3 shadow-[0_18px_40px_rgba(0,0,0,0.25)] border border-white/60 aspect-square text-sm font-medium"
				>
					<div className="flex flex-col items-center gap-1">
						<Upload className="h-7 w-7" strokeWidth={1.5} />
						<span className="text-lg font-medium">Add FAQ</span>
					</div>
				</button>
			</div>

			<div className="absolute left-12 right-12 top-[140px] di1-anim-in" style={{ animationDelay: "40ms" }}>
				<div className="rounded-[18px] overflow-hidden">
					<div className="bg-[linear-gradient(180.04deg,_#FFFFFF_0.04%,_rgba(255,255,255,0)_99.96%)] backdrop-blur-md relative">
						<div className="px-3 w-full">
							<div className="bg-black absolute top-2 w-[calc(100%-24px)] h-[60px] md:h-[100px] rounded-md">
								<div className="flex h-full items-center justify-between px-8">
									<div className="left-col flex items-center gap-8 ">
										<Image src={IMAGE_URLS.WITZO_WHITE_EYES} alt="Dashboard Background" width={50} height={50} />
										<h3 className="text-white text-[24px] font-medium tracking-[-0.036em]">Witzo Ai Agent</h3>
									</div>
									<div className="right-col">
										<X className="h-10 w-10 text-white" strokeWidth={1} />
									</div>
								</div>
							</div>
						</div>
						<div className="px-8 py-8">
							<svg
								width="100%"
								viewBox="0 0 735 420"
								fill="none"
								xmlns="http://www.w3.org/2000/svg"
								className="w-full h-auto opacity-70"
							>
								<defs>
									<linearGradient id="di1_shimmer" x1="0" y1="0" x2="1" y2="0">
										<stop offset="0" stopColor="rgba(255,255,255,0.02)" />
										<stop offset="0.5" stopColor="rgba(255,255,255,0.4)" />
										<stop offset="1" stopColor="rgba(255,255,255,0.02)" />
										<animate attributeName="x1" values="-1;1" dur="1.2s" repeatCount="indefinite" />
										<animate attributeName="x2" values="0;2" dur="1.2s" repeatCount="indefinite" />
									</linearGradient>

									<mask id="di1_mask">
										<rect width="735" height="420" fill="black" />
										<rect x="53.6641" y="149.405" width="575.548" height="27.357" rx="13.6785" fill="white" />
										<rect x="53.6641" y="192.545" width="468.225" height="22.096" rx="11.048" fill="white" />
										<rect x="53.6641" y="253.572" width="629.21" height="11.5741" rx="5.78705" fill="white" />
										<rect x="53.6641" y="276.72" width="629.21" height="9.46972" rx="4.73486" fill="white" />
										<rect x="53.6641" y="297.764" width="629.21" height="11.5741" rx="5.78705" fill="white" />
										<rect x="53.6641" y="320.913" width="629.21" height="9.46972" rx="4.73486" fill="white" />
										<rect x="53.6641" y="372.47" width="629.21" height="8.41753" rx="4.20876" fill="white" />
										<rect x="53.6641" y="395.618" width="414.563" height="10.5219" rx="5.26095" fill="white" />
									</mask>
								</defs>

								<g mask="url(#di1_mask)">
									<rect width="735" height="420" fill="rgba(255,255,255,0.18)" />
									<rect width="735" height="420" fill="url(#di1_shimmer)" opacity="1" />
								</g>
							</svg>
						</div>
					</div>
				</div>
			</div>

			<div className="absolute left-10 bottom-30 di1-anim-in" style={{ animationDelay: "200ms" }}>
				<button
					type="button"
					className="bg-[radial-gradient(109.91%_109.91%_at_64.53%_116.38%,_#CBB0CC_0%,_#FFF2FF_94.23%),linear-gradient(0deg,_rgba(0,0,0,0.9),_rgba(0,0,0,0.9))] aspect-square backdrop-blur rounded-[10px] px-4 py-3 shadow-[0_18px_40px_rgba(0,0,0,0.25)] border border-white/60"
				>
					<div className="flex flex-col items-center gap-2">
						<Upload className="h-7 w-7" strokeWidth={1.5} />
						<span className="text-lg font-medium">Upload</span>
					</div>
				</button>
			</div>
		</div>
	);
}
