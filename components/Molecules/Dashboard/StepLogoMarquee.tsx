import React from "react";
import Image from "next/image";
import Marquee from "react-fast-marquee";
import { IMAGE_URLS } from "@/constants/images.constants";

export default function StepLogoMarquee() {
	return (
		<section>
			<div className="flex brand_logo_marquee mt-5">
				<Marquee speed={50} autoFill gradient pauseOnHover>
					<div className="marqee-wrapper flex gap-2 md:gap-4">
						<div className="item px-4 xl:p-0 h-[70px] md:h-[78px] w-[122px] md:w-[175px] group transition flex justify-center items-center rounded-[10px] xl:rounded-[7px] bg-gray-100">
							<Image
								src={IMAGE_URLS.NEXT_JS}
								alt="NEXT JS"
								width={86}
								height={11}
								className="w-[100px] md:w-[111px] h-[60px] object-contain transition"
							/>
						</div>
						<div className="item px-4 xl:p-0 h-[70px] md:h-[78px] w-[122px] md:w-[175px] group transition flex justify-center items-center rounded-[10px] xl:rounded-[7px] bg-gray-100">
							<Image
								src={IMAGE_URLS.GODADDY}
								alt="GODADDY"
								width={86}
								height={11}
								className="w-[100px] md:w-[111px] h-[60px] object-contain transition"
							/>
						</div>
						<div className="item px-4 xl:p-0 h-[70px] md:h-[78px] w-[122px] md:w-[175px] group transition flex justify-center items-center rounded-[10px] xl:rounded-[7px] bg-gray-100">
							<Image
								src={IMAGE_URLS.GOOGLE_SITE}
								alt="GOOGLE SITE"
								width={86}
								height={11}
								className="w-[100px] md:w-[111px] h-[60px] object-contain transition"
							/>
						</div>
						<div className="item px-4 xl:p-0 h-[70px] md:h-[78px] w-[122px] md:w-[175px] group transition flex justify-center items-center rounded-[10px] xl:rounded-[7px] bg-gray-100">
							<Image
								src={IMAGE_URLS.SHOPIFY}
								alt="SHOPIFY"
								width={86}
								height={11}
								className="w-[100px] md:w-[111px] h-[60px] object-contain transition"
							/>
						</div>
					</div>
				</Marquee>
			</div>
			<div className="flex brand_logo_marquee mt-5">
				<Marquee speed={50} autoFill gradient pauseOnHover direction="right">
					<div className="marqee-wrapper flex gap-2 md:gap-4">
						<div className="item px-4 xl:p-0 h-[70px] md:h-[78px] w-[122px] md:w-[175px] group transition flex justify-center items-center rounded-[10px] xl:rounded-[7px] bg-gray-100">
							<Image
								src={IMAGE_URLS.WEEBLY}
								alt="WEEBLY"
								width={86}
								height={11}
								className="w-[100px] md:w-[111px] h-[60px] object-contain transition"
							/>
						</div>
						<div className="item px-4 xl:p-0 h-[70px] md:h-[78px] w-[122px] md:w-[175px] group transition flex justify-center items-center rounded-[10px] xl:rounded-[7px] bg-gray-100">
							<Image
								src={IMAGE_URLS.WOOCOMMERCE}
								alt="WOOCOMMERCE"
								width={86}
								height={11}
								className="w-[100px] md:w-[111px] h-[60px] object-contain transition"
							/>
						</div>
						<div className="item px-4 xl:p-0 h-[70px] md:h-[78px] w-[122px] md:w-[175px] group transition flex justify-center items-center rounded-[10px] xl:rounded-[7px] bg-gray-100">
							<Image
								src={IMAGE_URLS.WORDPRESS}
								alt="WORDPRESS"
								width={86}
								height={11}
								className="w-[100px] md:w-[111px] h-[60px] object-contain transition"
							/>
						</div>
						<div className="item px-4 xl:p-0 h-[70px] md:h-[78px] w-[122px] md:w-[175px] group transition flex justify-center items-center rounded-[10px] xl:rounded-[7px] bg-gray-100">
							<Image
								src={IMAGE_URLS.WIX}
								alt="WIX"
								width={86}
								height={11}
								className="w-[100px] md:w-[111px] h-[60px] object-contain transition"
							/>
						</div>
						<div className="item px-4 xl:p-0 h-[70px] md:h-[78px] w-[122px] md:w-[175px] group transition flex justify-center items-center rounded-[10px] xl:rounded-[7px] bg-gray-100">
							<Image
								src={IMAGE_URLS.BLOGGER}
								alt="BLOGGER"
								width={86}
								height={11}
								className="w-[100px] md:w-[111px] h-[60px] object-contain transition"
							/>
						</div>
					</div>
				</Marquee>
			</div>
			<div className="flex brand_logo_marquee mt-5">
				<Marquee speed={50} autoFill gradient pauseOnHover>
					<div className="marqee-wrapper flex gap-2 md:gap-4">
						<div className="item px-4 xl:p-0 h-[70px] md:h-[78px] w-[122px] md:w-[175px] group transition flex justify-center items-center rounded-[10px] xl:rounded-[7px] bg-gray-100">
							<Image
								src={IMAGE_URLS.FRAMER}
								alt="FRAMER"
								width={86}
								height={11}
								className="w-[100px] md:w-[111px] h-[60px] object-contain transition"
							/>
						</div>
						<div className="item px-4 xl:p-0 h-[70px] md:h-[78px] w-[122px] md:w-[175px] group transition flex justify-center items-center rounded-[10px] xl:rounded-[7px] bg-gray-100">
							<Image
								src={IMAGE_URLS.HTML}
								alt="HTML"
								width={86}
								height={11}
								className="w-[100px] md:w-[111px] h-[60px] object-contain transition"
							/>
						</div>
						<div className="item px-4 xl:p-0 h-[70px] md:h-[78px] w-[122px] md:w-[175px] group transition flex justify-center items-center rounded-[10px] xl:rounded-[7px] bg-gray-100">
							<Image
								src={IMAGE_URLS.NEXT_JS}
								alt="NEXT JS"
								width={86}
								height={11}
								className="w-[100px] md:w-[111px] h-[60px] object-contain transition"
							/>
						</div>
						<div className="item px-4 xl:p-0 h-[70px] md:h-[78px] w-[122px] md:w-[175px] group transition flex justify-center items-center rounded-[10px] xl:rounded-[7px] bg-gray-100">
							<Image
								src={IMAGE_URLS.GODADDY}
								alt="GODADDY"
								width={86}
								height={11}
								className="w-[100px] md:w-[111px] h-[60px] object-contain transition"
							/>
						</div>
					</div>
				</Marquee>
			</div>
		</section>
	);
}
