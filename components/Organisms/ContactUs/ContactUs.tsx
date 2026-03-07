"use client";

import ContactForm from "@/components/Molecules/ContactForm/ContactForm";
import { ArrowUpRight, Clock3, Mail, Phone, Sparkles, WandSparkles } from "lucide-react";
import Link from "next/link";

const contactChannels = [
	{
		title: "Email our team",
		description: "Send product questions, pricing requests, or partnership ideas directly to us.",
		value: "info@witzo.ai",
		href: "mailto:info@witzo.ai",
		icon: Mail,
		accent: "from-[#F9DAC3] via-[#FE4D3A] to-[#7908FB]",
	},
	{
		title: "Call for a quick discussion",
		description: "Speak with us if you want to evaluate fit, rollout planning, or enterprise scope.",
		value: "+91 9353370081",
		href: "tel:+919353370081",
		icon: Phone,
		accent: "from-[#F9DAC3] via-[#FE4D3A] to-[#7908FB]",
	},
];

const nextSteps = [
	"Share your website, use case, or pricing questions.",
	"We review the setup, goals, and rollout requirements.",
	"You get a tailored reply or a demo discussion from the team.",
];

const reasonsToContact = [
	"Pricing and plan guidance",
	"Enterprise rollout and onboarding",
	"Custom AI workflow discussions",
	"Technical setup help before launch",
];

const ContactPage = () => {
	return (
		<div className="relative overflow-hidden bg-VariantBlack text-white">
			<div className="pointer-events-none absolute inset-0 opacity-70">
				<div className="absolute inset-0 bg-[linear-gradient(180deg,rgba(8,7,14,0.96)_0%,rgba(8,7,14,1)_100%)]" />
				<div className="absolute left-[-12%] top-18 h-64 w-64 rounded-full bg-[linear-gradient(340.09deg,_#F9DAC3_2.55%,_#FE4D3A_24.89%,_#BD23A1_46.81%,_#7908FB_71.26%,_#471791_90.23%)] opacity-25 blur-[110px]" />
				<div className="absolute bottom-10 right-[-8%] h-72 w-72 rounded-full bg-[linear-gradient(340.09deg,_#F9DAC3_2.55%,_#FE4D3A_24.89%,_#BD23A1_46.81%,_#7908FB_71.26%,_#471791_90.23%)] opacity-18 blur-[130px]" />
			</div>

			<section className="sec-padding relative z-10">
				<div className="container">
					<div className="border-x border-[#202026]">
						<div className="border-b border-[#202026] px-6 py-16 md:px-10 md:py-20">
							<div className="grid gap-14 lg:grid-cols-[1.1fr_0.9fr] lg:items-start">
								<div className="max-w-3xl">
									<div className="inline-flex items-center gap-2 rounded-full border border-[#202026] bg-black/30 px-4 py-2 text-sm text-[#FFA664] shadow-[0_10px_30px_rgba(0,0,0,0.18)]">
										<Sparkles className="h-4 w-4" />
										<span>Talk to Witzo</span>
									</div>

									<h1 className="mt-8 text-[42px] font-semibold leading-[1.05] tracking-[-0.03em] text-white md:text-[64px]">
										Bring your AI assistant idea into a real customer workflow
									</h1>
									<p className="mt-6 max-w-2xl text-lg leading-8 text-VariantGray">
										If you want help choosing a plan, mapping your chatbot rollout, or discussing a custom setup, send
										us the details here. We&apos;ll respond with the next practical step.
									</p>

									<div className="mt-10 grid gap-4 sm:grid-cols-3">
										<div className="rounded-3xl border border-[#202026] bg-black/25 p-5 backdrop-blur-sm">
											<p className="text-sm uppercase tracking-[0.2em] text-[#FFA664]">Response</p>
											<p className="mt-3 text-3xl font-semibold text-white">24h</p>
											<p className="mt-2 text-sm leading-6 text-VariantGray">Typical reply window for new inquiries.</p>
										</div>
										<div className="rounded-3xl border border-[#202026] bg-black/25 p-5 backdrop-blur-sm">
											<p className="text-sm uppercase tracking-[0.2em] text-[#FFA664]">Support</p>
											<p className="mt-3 text-3xl font-semibold text-white">Hands-on</p>
											<p className="mt-2 text-sm leading-6 text-VariantGray">
												Plan fit, onboarding, and deployment guidance.
											</p>
										</div>
										<div className="rounded-3xl border border-[#202026] bg-black/25 p-5 backdrop-blur-sm">
											<p className="text-sm uppercase tracking-[0.2em] text-[#FFA664]">Best for</p>
											<p className="mt-3 text-3xl font-semibold text-white">Growth</p>
											<p className="mt-2 text-sm leading-6 text-VariantGray">
												Teams moving from trial to production rollout.
											</p>
										</div>
									</div>
								</div>

								<div className="rounded-[32px] border border-[#202026] bg-[linear-gradient(180deg,rgba(12,11,20,0.96)_0%,rgba(8,7,14,0.98)_100%)] p-6 shadow-[0_30px_90px_rgba(0,0,0,0.35)] backdrop-blur-sm md:p-8">
									<div className="flex items-start justify-between gap-4">
										<div>
											<p className="text-sm uppercase tracking-[0.2em] text-[#FFA664]">Direct access</p>
											<h2 className="mt-3 text-2xl font-semibold text-white">Talk to a human, not a queue</h2>
										</div>
										<div className="rounded-2xl border border-[#202026] bg-black/35 p-3 text-[#FFA664]">
											<WandSparkles className="h-5 w-5" />
										</div>
									</div>

									<div className="mt-8 space-y-4">
										{contactChannels.map((channel) => {
											const Icon = channel.icon;

											return (
												<Link
													key={channel.title}
													href={channel.href}
													className="group block rounded-3xl border border-[#202026] bg-black/30 p-5 transition-transform duration-300 hover:-translate-y-1 hover:bg-white/[0.03]"
												>
													<div className="flex items-start gap-4">
														<div
															className={`flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-gradient-to-br ${channel.accent} text-white`}
														>
															<Icon className="h-5 w-5" />
														</div>
														<div className="min-w-0">
															<p className="text-sm uppercase tracking-[0.16em] text-[#FFA664]">{channel.title}</p>
															<p className="mt-2 text-lg font-medium text-white">{channel.value}</p>
															<p className="mt-2 text-sm leading-6 text-VariantGray">{channel.description}</p>
														</div>
														<ArrowUpRight className="mt-1 h-5 w-5 shrink-0 text-[#FFA664] transition-transform duration-300 group-hover:translate-x-1 group-hover:-translate-y-1" />
													</div>
												</Link>
											);
										})}
									</div>

									<div className="mt-8 rounded-3xl border border-[#202026] bg-black/30 p-5">
										<div className="flex items-center gap-3">
											<div className="rounded-2xl bg-white/[0.04] p-2 text-[#FFA664]">
												<Clock3 className="h-5 w-5" />
											</div>
											<div>
												<p className="text-sm uppercase tracking-[0.16em] text-[#FFA664]">What happens next</p>
												<p className="mt-1 text-base font-medium text-white">
													A clear follow-up, not an automated loop
												</p>
											</div>
										</div>
										<ul className="mt-5 space-y-4">
											{nextSteps.map((step, index) => (
												<li key={step} className="flex gap-4">
													<div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full border border-[#202026] bg-white/[0.04] text-sm text-[#FFA664]">
														{index + 1}
													</div>
													<p className="pt-1 text-sm leading-6 text-VariantGray">{step}</p>
												</li>
											))}
										</ul>
									</div>
								</div>
							</div>
						</div>

						<div className="grid gap-0 lg:grid-cols-[0.42fr_0.58fr]">
							<div className="border-b border-r-0 border-[#202026] bg-black/20 px-6 py-12 md:px-10 lg:border-b-0 lg:border-r">
								<p className="text-sm uppercase tracking-[0.2em] text-[#FFA664]">What teams ask us about</p>
								<h2 className="mt-4 text-3xl font-semibold leading-tight text-white">
									Pricing, onboarding, integrations, and rollout planning
								</h2>
								<p className="mt-5 text-base leading-7 text-VariantGray">
									Use the form to tell us what you are building. If you already know your use case, add as much context
									as possible and we&apos;ll make the response faster and more specific.
								</p>

								<div className="mt-10 space-y-3">
									{reasonsToContact.map((reason) => (
										<div
											key={reason}
											className="rounded-2xl border border-[#202026] bg-white/[0.02] px-4 py-4 text-sm text-VariantGray"
										>
											{reason}
										</div>
									))}
								</div>
							</div>

							<div
								id="contact-us-form"
								className="bg-[linear-gradient(180deg,rgba(12,11,20,0.96)_0%,rgba(8,7,14,0.98)_100%)] px-6 py-12 md:px-10"
							>
								<div className="mx-auto max-w-2xl">
									<p className="text-sm uppercase tracking-[0.2em] text-[#FFA664]">Send your message</p>
									<h2 className="mt-4 text-3xl font-semibold text-white md:text-4xl">
										Tell us what you need from Witzo
									</h2>
									<p className="mt-4 max-w-xl text-base leading-7 text-VariantGray">
										Share your site, your plan, or the customer workflow you want to automate. We&apos;ll get back to
										you with the right next step.
									</p>

									<div className="mt-10 rounded-[32px] border border-[#202026] bg-black/30 p-6 shadow-[0_24px_70px_rgba(0,0,0,0.32)] md:p-8">
										<ContactForm />
									</div>
								</div>
							</div>
						</div>
					</div>
				</div>
			</section>
		</div>
	);
};

export default ContactPage;
