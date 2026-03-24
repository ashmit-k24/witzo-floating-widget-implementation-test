import React from "react";

const HeroSection = () => {
	return (
		<section className="HeroSection min-h-screen pt-14 bg-[linear-gradient(360deg,rgba(123,9,248,0.14)_0%,rgba(243,70,75,0.1)_49.39%,rgba(250,189,167,0)_100%)]">
			<div className="container">
				<div className="top-section mx-auto  text-center max-w-228.75">
					<h1 className="section-title-h1 mb-7.5">
						AI Chatbot for Websites
						<br /> That Learns From <span>Your Content</span>
					</h1>
					<p>
						Train an AI agent on your website in minutes. Witzo learns from your website pages and documents to answer
						visitor questions automatically.
					</p>
				</div>
			</div>
		</section>
	);
};

export default HeroSection;
