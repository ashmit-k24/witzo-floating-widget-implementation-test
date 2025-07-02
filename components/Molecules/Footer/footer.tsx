import AnimatedButton from "@/components/Atoms/AnimatedButton/animatedButton";

export default function Footer() {
	return (
		<footer
			className="py-16 px-4 bg-cover bg-center h-full mt-10"
			style={{ backgroundImage: "url('/assets/Benefits-bg.webp')" }}
		>
			<div className="flex flex-col justify-between">
				<main className="text-white max-w-7xl mx-auto w-full">
					<div className="flex justify-center items-center  w-full mb-10">
						<div className="w-[130px] flex items-center">
							<div className="w-full h-[1px] bg-gradient-to-r from-transparent via-white to-white" />
							<div className="w-3 h-3 bg-white rounded-full flex-shrink-0" />
						</div>

						<div className="mx-6">
							<div className="p-[1px] rounded-full bg-gradient-to-r from-[#F9DAC3] via-[#FE4D3A] to-[#7908FB] hover:shadow-lg transition-all duration-300">
								<button className="bg-[#230B40] text-white px-8 py-[10px] rounded-full text-base sm:text-lg font-medium hover:bg-gradient-to-r from-[#F9DAC3] via-[#FE4D3A] to-[#7908FB] transition-all duration-300 transform hover:scale-105 focus:outline-none">
									Book a free demo with the
								</button>
							</div>
						</div>

						<div className="w-[130px] flex items-center">
							<div className="w-3 h-3 bg-white rounded-full flex-shrink-0" />
							<div className="w-full h-[1px] bg-gradient-to-l from-transparent via-white to-white" />
						</div>
					</div>

					<h1 className="text-white section-title-h2 text-center  mb-3">Best AI software development company, WITZO</h1>
					<p className="text-gray-300 text-sm sm:text-base leading-relaxed text-center max-w-2xl mx-auto mb-10">
						See how our AI agents cut costs, automate tasks, and increase your business efficiency.
					</p>

					<div className="flex justify-center items-center gap-3 mb-16 cursor-pointer select-none">
						<AnimatedButton variant="gradient" className="mt-2">
							Build for me
						</AnimatedButton>
					</div>

					<div className="relative w-full max-w-[1200px] mx-auto py-4 px-4 sm:px-6 md:px-10 lg:px-16">
						<img
							src="/assets/Vector.png"
							alt="WITZO background"
							className="absolute inset-0 w-full h-full object-contain opacity-20 pointer-events-none select-none"
							style={{ top: "5%", left: "50%", transform: "translate(-50%, -50%)" }}
						/>
						<div className="relative z-10 flex flex-col md:flex-row justify-between gap-12">
							<div className="max-w-sm">
								<div className="flex items-center gap-2 mb-4">
									<img src="/assets/Frame2147225272.png" alt="WITZO logo" className="h-24" />
								</div>
								<p className="text-sm leading-relaxed text-gray-300 mb-8 max-w-[320px]">
									WItzo - AI agent development company builds custom multi-agent systems &amp; AI chatbots for sales,
									marketing, lead generation, bookings, and content creation.
								</p>
							</div>

							<div className="flex flex-col sm:flex-row gap-12 sm:gap-20 text-base font-medium text-gray-300">
								<div>
									<h3 className="mb-4 text-xl font-semibold text-white">Company</h3>
									<ul className="space-y-2">
										<li className="hover:text-white transition cursor-pointer">About us</li>
										<li className="hover:text-white transition cursor-pointer">Resources</li>
									</ul>
								</div>
								<div>
									<h3 className="mb-4 text-xl font-semibold text-white">Products</h3>
									<ul className="space-y-2">
										<li className="hover:text-white transition cursor-pointer">AI Voice Bot</li>
										<li className="hover:text-white transition cursor-pointer">AI Chat Bot</li>
									</ul>
								</div>
								<div>
									<h3 className="mb-4 text-xl font-semibold text-white">Social Links</h3>
									<ul className="space-y-2">
										<li className="flex items-center gap-2 hover:text-white transition cursor-pointer">
											<img src="/assets/Instagram.png" alt="Instagram" className="w-5 h-5" />
											<span>Instagram</span>
										</li>
										<li className="flex items-center gap-2 hover:text-white transition cursor-pointer">
											<img src="/assets/Linkedin.png" alt="LinkedIn" className="w-5 h-5" />
											<span>LinkedIn</span>
										</li>
									</ul>
								</div>
							</div>
						</div>
					</div>

					<hr className="border-gray-700" />
				</main>

				<div className="text-gray-400 text-base px-4 sm:px-10 md:px-16 lg:px-24 xl:px-32 py-2 max-w-[1440px] mx-auto w-full flex flex-col sm:flex-row justify-between items-center gap-3 sm:gap-0">
					<span>&copy; WITZO 2025</span>
					<div className="flex gap-6 text-base">
						<a href="#" className="hover:text-white transition">
							Privacy Policy
						</a>
						<a href="#" className="hover:text-white transition">
							Terms Of Use
						</a>
					</div>
				</div>
			</div>
		</footer>
	);
}
