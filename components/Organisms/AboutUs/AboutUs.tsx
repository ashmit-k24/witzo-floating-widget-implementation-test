"use client";
import {
	ArrowRight,
	Briefcase,
	CheckCircle,
	Eye,
	Globe,
	Lightbulb,
	Phone,
	Settings,
	Sparkles,
	Star,
	Target,
	Users,
} from "lucide-react";
import { useEffect, useState } from "react";

const AboutUsPage = () => {
	const [isVisible, setIsVisible] = useState(false);

	useEffect(() => {
		setIsVisible(true);
	}, []);

	const trustedBrands = [
		"Zycus",
		"British Council",
		"Embassy",
		"EROS Innovation",
		"Indian Red Cross",
		"Prestige Group",
	];

	const whyChooseUs = [
		{
			icon: Settings,
			title: "Customized Development",
			description:
				"We focus on integrating specific aspects of your business to make it a customized solution, designed just for your operations.",
			gradient: "from-violet-500 to-purple-600",
			bgGradient: "from-violet-50 to-purple-50",
		},
		{
			icon: Users,
			title: "Professional Expertise",
			description:
				"Our team at Witzo consists of AI specialists and experienced developers who use their expertise to build your AI agents.",
			gradient: "from-emerald-500 to-teal-600",
			bgGradient: "from-emerald-50 to-teal-50",
		},
		{
			icon: Lightbulb,
			title: "Innovative Solutions",
			description:
				"Every AI agent project that we undertake is built with the latest technologies and tools to provide innovative solutions to businesses.",
			gradient: "from-orange-500 to-red-600",
			bgGradient: "from-orange-50 to-red-50",
		},
		{
			icon: CheckCircle,
			title: "End-to-End Services",
			description:
				"From identifying the AI agent needs and development to the integration and support, our team provides end-to-end services.",
			gradient: "from-blue-500 to-cyan-600",
			bgGradient: "from-blue-50 to-cyan-50",
		},
	];

	return (
		<div className="min-h-screen bg-gradient-to-br from-slate-50 via-white to-blue-50 relative overflow-hidden">
			{/* Background decoration */}
			<div className="absolute inset-0 overflow-hidden pointer-events-none">
				<div className="absolute -top-40 -right-40 w-80 h-80 bg-gradient-to-br from-purple-200 to-pink-200 rounded-full opacity-20 animate-pulse"></div>
				<div className="absolute -bottom-40 -left-40 w-80 h-80 bg-gradient-to-br from-blue-200 to-cyan-200 rounded-full opacity-20 animate-pulse delay-1000"></div>
			</div>

			{/* Header Banner */}
			<div className="relative overflow-hidden bg-gradient-to-r from-indigo-900 via-purple-900 to-pink-900">
				<div className="absolute inset-0 bg-black opacity-20"></div>

				{/* Animated background elements */}
				<div className="absolute inset-0">
					{[...Array(20)].map((_, i) => (
						<div
							key={i}
							className="absolute w-2 h-2 bg-white rounded-full opacity-30 animate-twinkle"
							style={{
								left: `${(i * 5.23) % 100}%`,
								top: `${(i * 7.89) % 100}%`,
								animationDelay: `${(i * 0.15) % 3}s`,
								animationDuration: `${2 + ((i * 0.1) % 2)}s`,
							}}
						/>
					))}
				</div>

				<div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-24">
					<div
						className={`text-center transition-all duration-1000 ${isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-10"}`}
					>
						<div className="flex items-center justify-center mb-6">
							<Sparkles className="w-8 h-8 text-yellow-400 mr-2 animate-spin-slow" />
							<h1 className="text-5xl md:text-7xl font-bold bg-gradient-to-r from-white to-purple-200 bg-clip-text text-transparent">
								About Us
							</h1>
							<Sparkles className="w-8 h-8 text-yellow-400 ml-2 animate-spin-slow" />
						</div>
						<p className="text-xl md:text-3xl mb-8 text-purple-200 font-light max-w-4xl mx-auto leading-relaxed">
							We take your digital transformation to the next level with our customized AI agent development solutions.
						</p>
						<button className="inline-flex items-center px-8 py-4 bg-gradient-to-r from-purple-600 to-pink-600 text-white font-semibold rounded-full shadow-lg hover:shadow-xl transform hover:scale-105 transition-all duration-300 group">
							Get Free Demo!
							<ArrowRight className="w-5 h-5 ml-2 group-hover:translate-x-1 transition-transform duration-300" />
						</button>

						{/* Success Stats */}
						<div className="flex items-center justify-center space-x-8 mt-12">
							<div className="flex items-center space-x-2">
								<Briefcase className="w-6 h-6 text-purple-300" />
								<span className="text-2xl font-bold text-white">2000+</span>
								<span className="text-purple-200">Projects</span>
							</div>
							<div className="w-px h-8 bg-purple-400 opacity-50"></div>
							<div className="flex items-center space-x-2">
								<Globe className="w-6 h-6 text-purple-300" />
								<span className="text-2xl font-bold text-white">25+</span>
								<span className="text-purple-200">Countries</span>
							</div>
						</div>
					</div>
				</div>

				{/* Floating elements */}
				<div className="absolute top-20 left-20 w-24 h-24 bg-white opacity-10 rounded-full animate-float-1"></div>
				<div className="absolute bottom-20 right-20 w-32 h-32 bg-white opacity-10 rounded-full animate-float-2"></div>
				<div className="absolute top-1/2 left-10 w-16 h-16 bg-purple-300 opacity-20 rounded-full animate-float-3"></div>
			</div>

			{/* Main Content */}
			<div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
				{/* The Birth of Witzo */}
				<section className="mb-24">
					<div
						className={`transition-all duration-1000 delay-200 ${isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-10"}`}
					>
						<h2 className="text-4xl md:text-5xl font-bold text-gray-800 mb-8 text-center">
							The Birth of{" "}
							<span className="bg-gradient-to-r from-purple-600 to-pink-600 bg-clip-text text-transparent">Witzo</span>
						</h2>
						<div className="bg-white rounded-3xl shadow-lg p-8 md:p-12 border border-purple-100">
							<p className="text-lg md:text-xl text-gray-700 leading-relaxed mb-6">
								Since 2013, our goal has been to help businesses like yours in their digital transformation journey,
								hence we started Webomindapps. In the past 12 years, we have built our expertise in services ranging
								from web development, web design, e-commerce development, and UI/UX development to customized web app
								development, CMS development, and digital marketing. With over 2000 projects successfully delivered
								across 25+ countries, we are the leading{" "}
								<span className="font-semibold text-purple-600">web development company in Bangalore</span>.
							</p>
							<p className="text-lg md:text-xl text-gray-700 leading-relaxed">
								As innovation drives the industries forward, we want to help businesses be at the forefront of the
								digital world. That&apos;s why, we are proud to introduce Witzo, a one-stop solution for businesses
								looking to optimize their operations with AI agents. Backed by a team of certified AI experts and
								experienced developers, we provide{" "}
								<span className="font-semibold text-purple-600">AI agent development solutions</span> that transform the
								way businesses function.
							</p>
						</div>
					</div>
				</section>

				{/* Trusted Brands */}
				<section className="mb-24">
					<div
						className={`transition-all duration-1000 delay-300 ${isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-10"}`}
					>
						<h3 className="text-3xl font-bold text-gray-800 mb-12 text-center">Trusted By Leading Brands</h3>
						<div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-6">
							{trustedBrands.map((brand, index) => (
								<div
									key={index}
									className="group bg-white rounded-2xl p-6 shadow-lg hover:shadow-xl transition-all duration-300 hover:scale-105 border border-gray-100"
								>
									<div className="text-center">
										<div className="w-16 h-16 bg-gradient-to-r from-purple-500 to-pink-500 rounded-full flex items-center justify-center mx-auto mb-4 group-hover:scale-110 transition-transform duration-300">
											<span className="text-white font-bold text-lg">{brand.charAt(0)}</span>
										</div>
										<h4 className="font-semibold text-gray-800 text-sm">{brand}</h4>
									</div>
								</div>
							))}
						</div>
					</div>
				</section>

				{/* Our Solutions */}
				<section className="mb-24">
					<div
						className={`transition-all duration-1000 delay-400 ${isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-10"}`}
					>
						<h2 className="text-4xl md:text-5xl font-bold text-gray-800 mb-8 text-center">
							Our{" "}
							<span className="bg-gradient-to-r from-purple-600 to-pink-600 bg-clip-text text-transparent">
								Solutions
							</span>
						</h2>
						<div className="bg-gradient-to-r from-violet-50 to-purple-50 rounded-3xl p-8 md:p-12 border border-purple-100">
							<p className="text-lg md:text-xl text-gray-700 leading-relaxed mb-6">
								At Witzo, our solutions include voice-based, chat-based, and e-commerce AI agents that simplify complex
								workflows, increase productivity, and save countless hours in repetitive tasks. Our AI agents are
								powered by the latest technologies and tools that match the changing requirements of various industries.
								We focus on developing smart AI agents that autonomously perform tasks with minimal human intervention.
								Witzo&apos;s <span className="font-semibold text-purple-600">AI agent development services</span> are
								fast, secure, affordable, and reliable.
							</p>
							<p className="text-lg md:text-xl text-gray-700 leading-relaxed mb-6">
								We don&apos;t build basic chat or voice bots, but we develop intelligent AI agents that think, learn,
								and scale with your business.
							</p>
							<p className="text-lg md:text-xl text-gray-700 leading-relaxed">
								Our solutions for the future will focus on building a SaaS-based platform that allows businesses to
								develop their own AI agents as per their needs. With our full-fledged AI agent development platform,
								businesses can easily build their AI agents with an affordable subscription.
							</p>
						</div>
					</div>
				</section>

				{/* Vision and Mission */}
				<section className="mb-24">
					<div
						className={`transition-all duration-1000 delay-500 ${isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-10"}`}
					>
						<h2 className="text-4xl md:text-5xl font-bold text-gray-800 mb-12 text-center">
							Our Vision &{" "}
							<span className="bg-gradient-to-r from-purple-600 to-pink-600 bg-clip-text text-transparent">
								Mission
							</span>
						</h2>
						<div className="grid md:grid-cols-2 gap-8">
							<div className="group bg-white rounded-3xl p-8 shadow-lg hover:shadow-xl transition-all duration-300 hover:scale-105 border border-purple-100">
								<div className="flex items-center mb-6">
									<div className="w-12 h-12 bg-gradient-to-r from-purple-500 to-pink-500 rounded-full flex items-center justify-center group-hover:scale-110 transition-transform duration-300">
										<Eye className="w-6 h-6 text-white" />
									</div>
									<h3 className="text-2xl font-bold text-gray-800 ml-4">Vision</h3>
								</div>
								<p className="text-lg text-gray-700 leading-relaxed">
									Our vision is to be a trusted platform for businesses across industries looking to develop AI agents
									that improve their workflows.
								</p>
							</div>
							<div className="group bg-white rounded-3xl p-8 shadow-lg hover:shadow-xl transition-all duration-300 hover:scale-105 border border-purple-100">
								<div className="flex items-center mb-6">
									<div className="w-12 h-12 bg-gradient-to-r from-emerald-500 to-teal-500 rounded-full flex items-center justify-center group-hover:scale-110 transition-transform duration-300">
										<Target className="w-6 h-6 text-white" />
									</div>
									<h3 className="text-2xl font-bold text-gray-800 ml-4">Mission</h3>
								</div>
								<p className="text-lg text-gray-700 leading-relaxed">
									Our mission is simple: to help your business be smarter, faster, and yield successful results with our
									AI agent development services.
								</p>
							</div>
						</div>
					</div>
				</section>

				{/* Why Choose Witzo */}
				<section className="mb-24">
					<div
						className={`transition-all duration-1000 delay-600 ${isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-10"}`}
					>
						<h2 className="text-4xl md:text-5xl font-bold text-gray-800 mb-12 text-center">
							Why Choose{" "}
							<span className="bg-gradient-to-r from-purple-600 to-pink-600 bg-clip-text text-transparent">Witzo</span>
						</h2>
						<div className="grid md:grid-cols-2 gap-8">
							{whyChooseUs.map((item, index) => (
								<div key={index} className="group transform transition-all duration-700 hover:scale-105">
									<div
										className={`relative overflow-hidden rounded-3xl bg-gradient-to-r ${item.bgGradient} transition-all duration-500 shadow-lg hover:shadow-2xl border border-white/50`}
									>
										<div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/20 to-transparent -translate-x-full group-hover:translate-x-full transition-transform duration-1000"></div>

										<div className="relative p-8">
											<div className="flex items-center mb-6">
												<div
													className={`w-14 h-14 bg-gradient-to-r ${item.gradient} rounded-2xl flex items-center justify-center group-hover:scale-110 group-hover:rotate-12 transition-all duration-500 shadow-lg`}
												>
													<item.icon className="w-7 h-7 text-white" />
												</div>
												<h3 className="text-2xl font-bold text-gray-800 ml-4 group-hover:text-gray-900 transition-colors">
													{item.title}
												</h3>
											</div>
											<p className="text-lg text-gray-700 leading-relaxed">{item.description}</p>
										</div>
									</div>
								</div>
							))}
						</div>
					</div>
				</section>

				{/* CTA Section */}
				<section className="text-center">
					<div
						className={`transition-all duration-1000 delay-700 ${isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-10"}`}
					>
						<div className="bg-gradient-to-r from-indigo-900 via-purple-900 to-pink-900 rounded-3xl p-12 relative overflow-hidden">
							<div className="absolute inset-0 bg-black opacity-10"></div>
							<div className="relative z-10">
								<div className="flex items-center justify-center mb-6">
									<Star className="w-8 h-8 text-yellow-400 mr-2" />
									<h2 className="text-3xl md:text-4xl font-bold text-white">
										Your business deserves a smarter solution
									</h2>
									<Star className="w-8 h-8 text-yellow-400 ml-2" />
								</div>
								<p className="text-xl text-purple-200 mb-8 max-w-3xl mx-auto">
									Contact Witzo today and let us help you build an AI agent that takes your business performance to the
									next level.
								</p>
								<button className="inline-flex items-center px-8 py-4 bg-gradient-to-r from-purple-600 to-pink-600 text-white font-semibold rounded-full shadow-lg hover:shadow-xl transform hover:scale-105 transition-all duration-300 group">
									<Phone className="w-5 h-5 mr-2" />
									Talk To Us!
									<ArrowRight className="w-5 h-5 ml-2 group-hover:translate-x-1 transition-transform duration-300" />
								</button>
							</div>
						</div>
					</div>
				</section>
			</div>

			<style jsx>{`
				@keyframes float-1 {
					0%,
					100% {
						transform: translateY(0px) rotate(0deg);
					}
					50% {
						transform: translateY(-20px) rotate(180deg);
					}
				}

				@keyframes float-2 {
					0%,
					100% {
						transform: translateY(0px) rotate(0deg);
					}
					50% {
						transform: translateY(-25px) rotate(-180deg);
					}
				}

				@keyframes float-3 {
					0%,
					100% {
						transform: translateY(0px) rotate(0deg);
					}
					50% {
						transform: translateY(-15px) rotate(360deg);
					}
				}

				@keyframes twinkle {
					0%,
					100% {
						opacity: 0.3;
						transform: scale(1);
					}
					50% {
						opacity: 1;
						transform: scale(1.5);
					}
				}

				@keyframes spin-slow {
					from {
						transform: rotate(0deg);
					}
					to {
						transform: rotate(360deg);
					}
				}

				.animate-float-1 {
					animation: float-1 6s ease-in-out infinite;
				}

				.animate-float-2 {
					animation: float-2 8s ease-in-out infinite;
				}

				.animate-float-3 {
					animation: float-3 10s ease-in-out infinite;
				}

				.animate-twinkle {
					animation: twinkle 2s ease-in-out infinite;
				}

				.animate-spin-slow {
					animation: spin-slow 3s linear infinite;
				}
			`}</style>
		</div>
	);
};

export default AboutUsPage;
