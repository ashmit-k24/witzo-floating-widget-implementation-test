import AuthModal from "@/components/Molecules/AuthModal/AuthModal";
import { ArrowUp } from "lucide-react";
import React, { useState } from "react";
import TechLogoMarquee from "./TechLogoMarquee";
import FadeInUp from "@/components/Animations/FadeInUp";

const LogoCustomer: React.FC = () => {
	const [isAuthModalOpen, setIsAuthModalOpen] = useState(false);

	return (
		<>
			<section className="logo_marquee relative bg-VariantBlack border-y border-[#202026]">
				<div className="container">
					<div className="border-x border-[#202026]">
						<div className="flex flex-col md:flex-row">
							<div className="md:w-1/2  border-r border-[#202026]">
								<div className="p-3 md:p-6">
									<FadeInUp delay={0.3}>
										<h2 className="section-title-h2 text-white">Inject Our AI Agent into Any Software</h2>
									</FadeInUp>
									<FadeInUp delay={0.5}>
										<p className="text-VariantGray mt-4">Deploy an AI-powered chatbot on your website in minutes.</p>
									</FadeInUp>
								</div>
								<div className="lg:h-[90px] w-full"></div>
								<div className="p-6 border-t border-[#202026] w-full md:p-6">
									<FadeInUp delay={0.7}>
										<button
											type="button"
											onClick={() => setIsAuthModalOpen(true)}
											className="group flex items-center gap-3 text-[#FFA664] text-[18px] font-medium hover:text-[#FFA664] transition-colors"
										>
											Create account now
											<ArrowUp className="w-5 h-5 transition-transform group-hover:translate-x-1 group-hover:-translate-y-1" />
										</button>
									</FadeInUp>
								</div>
							</div>
							<div className="md:w-1/2">
								<TechLogoMarquee />
							</div>
						</div>
					</div>
				</div>
			</section>
			<section className="bg-VariantBlack">
				<div className="container">
					<div className="border-x h-[100px] lg:h-[160px] border-[#202026]"></div>
				</div>
			</section>
			<AuthModal isOpen={isAuthModalOpen} onClose={() => setIsAuthModalOpen(false)} mode="signup" />
		</>
	);
};

export default LogoCustomer;
