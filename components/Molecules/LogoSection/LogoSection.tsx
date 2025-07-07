import { IMAGE_URLS } from "@/constants/images.constants";
import Image, { StaticImageData } from "next/image";
import React from "react";
import Marquee from "react-fast-marquee";

interface LogoItem {
	src: StaticImageData;
	alt: string;
	width: number;
	height: number;
}
interface LogoMarqueeProps {
	upperLogos: LogoItem[];
	lowerLogos: LogoItem[];
}

const LogoMarquee: React.FC<LogoMarqueeProps> = () => {
	return (
		<section className="logo_marquee relative">
			<div className="container rounded-[80px]">
				<h2 className="section-title-h2">Trusted By Leading Brands</h2>

				<div className="w-full relative mt-10 xl:mt-15">
					<div className="flex justify-end">
						<div className="w-full lg:w-7/12">
							<Marquee speed={60} pauseOnHover gradient autoFill>
								<div className="marqee-wrapper flex gap-2 md:gap-4">
									<div className="item px-4 xl:p-0 h-[102px] md:h-[136px] w-[122px] md:w-[175px] group hover:bg-midnightBlue transition flex justify-center items-center rounded-[16px] xl:rounded-[24px] bg-gray-100">
										<Image
											src={IMAGE_URLS.ZYCUS_LOGO}
											alt=""
											width={86}
											height={11}
											className="w-[100px] md:w-[111px] h-[90px] object-contain transition"
										/>
									</div>
									<div className="item px-4 xl:p-0 h-[102px] md:h-[136px] w-[122px] md:w-[175px] group hover:bg-midnightBlue transition flex justify-center items-center rounded-[16px] xl:rounded-[24px] bg-gray-100">
										<Image
											src={IMAGE_URLS.PRESTIGE_LOGO}
											alt=""
											width={86}
											height={11}
											className="w-[100px] md:w-[111px] h-[90px] object-contain transition"
										/>
									</div>
									<div className="item px-4 xl:p-0 h-[102px] md:h-[136px] w-[122px] md:w-[175px] group hover:bg-midnightBlue transition flex justify-center items-center rounded-[16px] xl:rounded-[24px] bg-gray-100">
										<Image
											src={IMAGE_URLS.EROS_LOGO}
											alt=""
											width={86}
											height={11}
											className="w-[100px] md:w-[111px] h-[90px] object-contain transition"
										/>
									</div>
									<div className="item px-4 xl:p-0 h-[102px] md:h-[136px] w-[122px] md:w-[175px] group hover:bg-midnightBlue transition flex justify-center items-center rounded-[16px] xl:rounded-[24px] bg-gray-100">
										<Image
											src={IMAGE_URLS.EMBASSY_LOGO}
											alt=""
											width={86}
											height={11}
											className="w-[100px] md:w-[111px] h-[90px] object-contain transition"
										/>
									</div>
									<div className="item px-4 xl:p-0 h-[102px] md:h-[136px] w-[122px] md:w-[175px] group hover:bg-midnightBlue transition flex justify-center items-center rounded-[16px] xl:rounded-[24px] bg-gray-100">
										<Image
											src={IMAGE_URLS.BRITISH_LOGO}
											alt=""
											width={86}
											height={11}
											className="w-[100px] md:w-[111px] h-[90px] object-contain transition"
										/>
									</div>
								</div>
							</Marquee>
						</div>
					</div>

					{/* Lower marquee */}
					<div className="flex justify-end lg:mr-20 mt-2 lg:mt-[22px]">
						<div className="w-full md:w-[750px]">
							<Marquee speed={60} pauseOnHover gradient autoFill direction="right">
								<div className="marqee-wrapper flex gap-2 md:gap-4">
									<div className="item px-4 xl:p-0 h-[102px] md:h-[136px] w-[122px] md:w-[175px] group hover:bg-midnightBlue transition flex justify-center items-center rounded-[16px] xl:rounded-[24px] bg-gray-100">
										<Image
											src={IMAGE_URLS.ZYCUS_LOGO}
											alt=""
											width={86}
											height={11}
											className="w-[100px] md:w-[111px] h-[90px] object-contain transition"
										/>
									</div>
									<div className="item px-4 xl:p-0 h-[102px] md:h-[136px] w-[122px] md:w-[175px] group hover:bg-midnightBlue transition flex justify-center items-center rounded-[16px] xl:rounded-[24px] bg-gray-100">
										<Image
											src={IMAGE_URLS.PRESTIGE_LOGO}
											alt=""
											width={86}
											height={11}
											className="w-[100px] md:w-[111px] h-[90px] object-contain transition"
										/>
									</div>
									<div className="item px-4 xl:p-0 h-[102px] md:h-[136px] w-[122px] md:w-[175px] group hover:bg-midnightBlue transition flex justify-center items-center rounded-[16px] xl:rounded-[24px] bg-gray-100">
										<Image
											src={IMAGE_URLS.EROS_LOGO}
											alt=""
											width={86}
											height={11}
											className="w-[100px] md:w-[111px] h-[90px] object-contain transition"
										/>
									</div>
									<div className="item px-4 xl:p-0 h-[102px] md:h-[136px] w-[122px] md:w-[175px] group hover:bg-midnightBlue transition flex justify-center items-center rounded-[16px] xl:rounded-[24px] bg-gray-100">
										<Image
											src={IMAGE_URLS.EMBASSY_LOGO}
											alt=""
											width={86}
											height={11}
											className="w-[100px] md:w-[111px] h-[90px] object-contain transition"
										/>
									</div>
									<div className="item px-4 xl:p-0 h-[102px] md:h-[136px] w-[122px] md:w-[175px] group hover:bg-midnightBlue transition flex justify-center items-center rounded-[16px] xl:rounded-[24px] bg-gray-100">
										<Image
											src={IMAGE_URLS.BRITISH_LOGO}
											alt=""
											width={86}
											height={11}
											className="w-[100px] md:w-[111px] h-[90px] object-contain transition"
										/>
									</div>
								</div>
							</Marquee>
						</div>
					</div>
				</div>
			</div>
		</section>
	);
};

export default LogoMarquee;
