"use client";
import { ArrowRight, Briefcase, Headphones, Mail, Phone, Sparkles, Star, Users } from "lucide-react";
import { useEffect, useState } from "react";

const ContactPage = () => {
	const [formData, setFormData] = useState({
		name: "",
		email: "",
		subject: "",
		message: "",
	});

	const [isVisible, setIsVisible] = useState(false);

	useEffect(() => {
		setIsVisible(true);
	}, []);

	const handleInputChange = (e: any) => {
		const { name, value } = e.target;
		setFormData((prev) => ({
			...prev,
			[name]: value,
		}));
	};

	const handleSubmit = (e: any) => {
		e.preventDefault();
		console.log("Form submitted:", formData);
		alert("Thank you for your message! We'll get back to you soon.");
		setFormData({ name: "", email: "", subject: "", message: "" });
	};

	const contactSections = [
		{
			icon: Briefcase,
			title: "Projects & Collaborations",
			description: "Let's build something amazing together",
			phone: "+91 9353-370-081",
			email: "info@webomindapps.com",
			gradient: "from-violet-500 to-purple-600",
			bgGradient: "from-violet-50 to-purple-50",
			hoverBg: "from-violet-100 to-purple-100",
			iconColor: "text-violet-600",
			delay: "delay-100",
		},
		{
			icon: Headphones,
			title: "Support & Assistance",
			description: "We're here to help you succeed",
			phone: "+91 8088-749-165",
			email: "support@webomindapps.com",
			gradient: "from-emerald-500 to-teal-600",
			bgGradient: "from-emerald-50 to-teal-50",
			hoverBg: "from-emerald-100 to-teal-100",
			iconColor: "text-emerald-600",
			delay: "delay-200",
		},
		{
			icon: Users,
			title: "Join Our Team",
			description: "Ready to make an impact?",
			phone: "+91 9977-476-308",
			email: "recruiter@webomindapps.com",
			gradient: "from-orange-500 to-red-600",
			bgGradient: "from-orange-50 to-red-50",
			hoverBg: "from-orange-100 to-red-100",
			iconColor: "text-orange-600",
			delay: "delay-300",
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
								left: `${Math.random() * 100}%`,
								top: `${Math.random() * 100}%`,
								animationDelay: `${Math.random() * 3}s`,
								animationDuration: `${2 + Math.random() * 2}s`,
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
							<h1 className="text-5xl md:text-7xl font-bold bg-gradient-to-r from-white to-purple-200 bg-clip-text text-transparent mt-10">
								Contact Us
							</h1>
							<Sparkles className="w-8 h-8 text-yellow-400 ml-2 animate-spin-slow" />
						</div>
						<p className="text-xl md:text-3xl mb-6 text-purple-200 font-light">We're here to answer your queries</p>
						<p className="text-lg md:text-xl text-purple-100 max-w-2xl mx-auto leading-relaxed">
							Reach out to us and let us know how we can help you achieve your goals!
						</p>
					</div>
				</div>

				{/* Floating elements */}
				<div className="absolute top-20 left-20 w-24 h-24 bg-white opacity-10 rounded-full animate-float-1"></div>
				<div className="absolute bottom-20 right-20 w-32 h-32 bg-white opacity-10 rounded-full animate-float-2"></div>
				<div className="absolute top-1/2 left-10 w-16 h-16 bg-purple-300 opacity-20 rounded-full animate-float-3"></div>
			</div>

			{/* Main Content */}
			<div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
				<div className="text-center mb-16">
					<h2 className="text-4xl md:text-5xl font-bold text-gray-800 mb-6">
						Get in{" "}
						<span className="bg-gradient-to-r from-purple-600 to-pink-600 bg-clip-text text-transparent">Touch</span>
					</h2>
					<p className="text-xl text-gray-600 max-w-3xl mx-auto">Choose the best way to reach us based on your needs</p>
				</div>

				<div className="grid md:grid-cols-1 gap-8 max-w-4xl mx-auto">
					{contactSections.map((section, index) => (
						<div
							key={index}
							className={`group transform transition-all duration-700 hover:scale-105 ${section.delay} ${isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-10"}`}
						>
							<div
								className={`relative overflow-hidden rounded-3xl bg-gradient-to-r ${section.bgGradient} hover:${section.hoverBg} transition-all duration-500 shadow-lg hover:shadow-2xl border border-white/50`}
							>
								{/* Shine effect */}
								<div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/20 to-transparent -translate-x-full group-hover:translate-x-full transition-transform duration-1000"></div>

								<div className="relative p-8 flex items-center space-x-6">
									<div className="flex-shrink-0">
										<div
											className={`w-16 h-16 bg-gradient-to-r ${section.gradient} rounded-2xl flex items-center justify-center group-hover:scale-110 group-hover:rotate-12 transition-all duration-500 shadow-lg`}
										>
											<section.icon className="w-8 h-8 text-white" />
										</div>
									</div>

									<div className="flex-1">
										<h3 className="text-2xl font-bold text-gray-800 mb-2 group-hover:text-gray-900 transition-colors">
											{section.title}
										</h3>
										<p className="text-gray-600 mb-4 text-lg">{section.description}</p>

										<div className="space-y-3">
											<div className="flex items-center space-x-3 group-hover:translate-x-2 transition-transform duration-300">
												<div
													className={`w-8 h-8 bg-gradient-to-r ${section.gradient} rounded-full flex items-center justify-center`}
												>
													<Phone className="w-4 h-4 text-white" />
												</div>
												<span className="text-gray-700 font-medium text-lg">{section.phone}</span>
											</div>
											<div className="flex items-center space-x-3 group-hover:translate-x-2 transition-transform duration-300 delay-100">
												<div
													className={`w-8 h-8 bg-gradient-to-r ${section.gradient} rounded-full flex items-center justify-center`}
												>
													<Mail className="w-4 h-4 text-white" />
												</div>
												<span className="text-gray-700 font-medium text-lg">{section.email}</span>
											</div>
										</div>
									</div>

									<div className="flex-shrink-0">
										<ArrowRight
											className={`w-6 h-6 ${section.iconColor} opacity-0 group-hover:opacity-100 group-hover:translate-x-2 transition-all duration-300`}
										/>
									</div>
								</div>
							</div>
						</div>
					))}
				</div>

				{/* Call to Action */}
				<div className="text-center mt-20">
					<div className="inline-flex items-center justify-center p-1 rounded-full bg-gradient-to-r from-purple-600 to-pink-600 shadow-lg">
						<div className="flex items-center justify-center px-8 py-4 bg-white rounded-full">
							<Star className="w-5 h-5 text-yellow-500 mr-2" />
							<span className="text-lg font-semibold text-gray-800">Ready to start your project?</span>
							<Star className="w-5 h-5 text-yellow-500 ml-2" />
						</div>
					</div>
					<p className="text-gray-600 mt-4 text-lg">We typically respond within 24 hours</p>
				</div>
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

				.delay-100 {
					animation-delay: 0.1s;
				}

				.delay-200 {
					animation-delay: 0.2s;
				}

				.delay-300 {
					animation-delay: 0.3s;
				}
			`}</style>
		</div>
	);
};

export default ContactPage;
