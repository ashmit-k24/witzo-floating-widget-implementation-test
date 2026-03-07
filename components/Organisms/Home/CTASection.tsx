import AuthModal from "@/components/Molecules/AuthModal/AuthModal";
import React, { useState } from "react";
import { Button } from "@/components/ui/button";
import { ArrowUpRight } from "lucide-react";
import FadeInUp from "@/components/Animations/FadeInUp";

const CTASection = () => {
	const [isAuthModalOpen, setIsAuthModalOpen] = useState(false);

	return (
		<>
			<section className="bg-VariantBlack relative  overflow-hidden border-t border-[#202026]">
				<div className="container">
					<div className="relative border-x border-[#202026] sec-padding z-10 flex flex-col items-center text-center">
						<FadeInUp delay={0.3}>
							<h2 className="section-title-h2 text-white w-full lg:w-[60%] mx-auto">
								Best AI Chatbot Platform for Modern Businesses
							</h2>
						</FadeInUp>
						<FadeInUp delay={0.5}>
							<p className="text-VariantGray text-base mt-5 px-3 w-full lg:w-[60%] mx-auto">
								Deploy AI automation trained on your own content. Engage visitors. Capture leads. Automate support.
							</p>
						</FadeInUp>
						<FadeInUp delay={0.7}>
							<Button
								variant="premium"
								size="premium"
								className="group font-normal flex items-center gap-2 mt-5"
								onClick={() => setIsAuthModalOpen(true)}
							>
								Get Started
								<ArrowUpRight className="w-5 h-5 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
							</Button>
						</FadeInUp>
					</div>
				</div>
			</section>
			<AuthModal isOpen={isAuthModalOpen} onClose={() => setIsAuthModalOpen(false)} mode="signup" />
		</>
	);
};

export default CTASection;
