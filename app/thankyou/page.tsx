"use client";
import Lottie from "react-lottie-player";
import BannerJson from "../../public/assets/json/banner.json";
import AnimatedButton from "@/components/Atoms/AnimatedButton/animatedButton";

const page = () => {
	return (
		<div
			className="relative z-10 bg-black
            before:content-[''] before:absolute before:w-full before:-top-[70%] before:h-[170%]
            before:bg-[url('/assets/VoiceAgent/bg-element.webp')] before:bg-no-repeat before:bg-top before:bg-cover before:z-[-10]"
		>
			<div className="container ">
				<div className="flex flex-col h-screen items-center justify-center">
					<Lottie
						loop
						animationData={BannerJson}
						play
						className="
								h-[200px] md:h-[300px] w-[200px] md:w-[300px]
								object-contain
								transition
								
							"
					/>
					<h1 className="text-center text-white section-title-h1">Thank You!</h1>
					<p className="text-center text-white text-lg mt-3 mb-5">
						Your submission has been received. We will get back to you shortly.
					</p>
					<AnimatedButton href="/" variant="filled">
						Go to HomePage
					</AnimatedButton>
				</div>
			</div>
		</div>
	);
};

export default page;
