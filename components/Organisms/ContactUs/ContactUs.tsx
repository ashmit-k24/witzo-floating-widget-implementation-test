"use client";

import ContactForm from "@/components/Molecules/ContactForm/ContactForm";
import ShinyText from "@/components/ShinyText";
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

			<section className="sec-padding !pb-0 relative z-10">
				<div className="md:border-t border-[#202026]">
					<div className="container">
						<div className="border-x border-[#202026]">
							<div className="border-b border-[#202026] px-4 py-16 md:px-7 md:py-14">
								<div className="grid gap-14 lg:grid-cols-[1.1fr_0.9fr] lg:items-start">
									<div className="">
										<div className="inline-flex items-center gap-2 rounded-full border border-[#202026] bg-black/30 px-4 py-2 text-sm text-[#FFA664] shadow-[0_10px_30px_rgba(0,0,0,0.18)]">
											<Sparkles className="h-4 w-4" />
											<span>Talk to Witzo</span>
										</div>

										<h1 className="mt-8 !section-title-h1 font-semibold leading-[1.1] tracking-[-0.03em] text-white">
											<ShinyText
												text="Bring your AI assistant idea into a real customer workflow"
												direction="right"
												speed={2.2}
												spread={120}
												yoyo={false}
												pauseOnHover={false}
												color="#FFFFFF"
												shineColor="#8F8F8F"
												className="shiny-inline font-medium"
											/>
										</h1>
										<p className="mt-6 max-w-2xl text-base leading-relaxed text-VariantGray">
											If you want help choosing a plan, mapping your chatbot rollout, or discussing a custom setup, send
											us the details here. We&apos;ll respond with the next practical step.
										</p>

										<div className="mt-10 grid gap-3 xl:grid-cols-3">
											<div className="rounded-[5px] border border-[#202026] bg-black/25 p-4 backdrop-blur-sm">
												<p className="text-sm uppercase tracking-[0.2em] text-white/70">Response</p>
												<p className="mt-3 text-2xl font-medium text-white">24h</p>
												<p className="mt-2 text-base !mb-0 leading-relaxed text-VariantGray">
													Typical reply window for new inquiries.
												</p>
											</div>
											<div className="rounded-[5px] border border-[#202026] bg-black/25 p-4 backdrop-blur-sm">
												<p className="text-sm uppercase tracking-[0.2em] text-white/70">Support</p>
												<p className="mt-3 text-2xl font-medium text-white">Hands-on</p>
												<p className="mt-2 text-base !mb-0 leading-relaxed text-VariantGray">
													Plan fit, onboarding, and deployment guidance.
												</p>
											</div>
											<div className="rounded-[5px] border border-[#202026] bg-black/25 p-4 backdrop-blur-sm">
												<p className="text-sm uppercase tracking-[0.2em] text-white/70">Best for</p>
												<p className="mt-3 text-2xl font-medium text-white">Growth</p>
												<p className="mt-2 text-base !mb-0 leading-relaxed text-VariantGray">
													Teams moving from trial to production rollout.
												</p>
											</div>
										</div>
									</div>

									<div className="rounded-[5px] md:rounded-[5px] border border-[#202026] bg-[linear-gradient(180deg,rgba(12,11,20,0.96)_0%,rgba(8,7,14,0.98)_100%)] p-4 shadow-[0_30px_90px_rgba(0,0,0,0.35)] backdrop-blur-sm  xl:p-8">
										<div className="flex items-start justify-between gap-4">
											<div>
												<p className="text-sm uppercase  text-white/70">Direct access</p>
												<h2 className="mt-3 text-2xl !font-normal text-white">Talk to a human, not a queue</h2>
											</div>
										</div>

										<div className="mt-8 space-y-4">
											{contactChannels.map((channel) => {
												const Icon = channel.icon;

												return (
													<Link
														key={channel.title}
														href={channel.href}
														className="group block rounded-[5px] md:border border-[#202026] bg-black/30 transition-transform duration-300 hover:bg-white/[0.03] md:p-4"
													>
														<div className="flex flex-col xl:flex-row items-start gap-4">
															<div
																className={`flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-black text-white`}
															>
																<Icon className="h-5 w-5" />
															</div>
															<div className="min-w-0">
																<h6 className="text-sm uppercase tracking-[0.16em] text-[#FFA664]">{channel.title}</h6>
																<p className="mt-2 text-lg font-medium text-white">{channel.value}</p>
																<p className="mt-2 !mb-0 text-sm leading-6 text-VariantGray">{channel.description}</p>
															</div>
															<ArrowUpRight className="mt-1 h-5 w-5 shrink-0 text-[#FFA664] transition-transform duration-300 group-hover:translate-x-1 group-hover:-translate-y-1" />
														</div>
													</Link>
												);
											})}
										</div>

										<div className="mt-8 rounded-[5px] border border-[#202026] bg-black/30 p-5">
											<div className="flex items-center gap-3">
												<div>
													<p className="text-sm uppercase !mb-0 text-white/70">What happens next</p>
													<p className="mt-1 text-base text-white">A clear follow-up, not an automated loop</p>
												</div>
											</div>
											<ul className="mt-5 space-y-3">
												{nextSteps.map((step, index) => (
													<li key={step} className="flex gap-3">
														<div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full border border-[#202026] bg-white/[0.04] text-sm text-[#FFA664]">
															{index + 1}
														</div>
														<p className="!mb-0 text-base leading-6 text-VariantGray">{step}</p>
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
									<h2 className="mt-4 text-3xl !font-normal leading-tight text-white">
										Pricing, onboarding, integrations, and rollout planning
									</h2>
									<p className="mt-5 text-base leading-relaxed text-VariantGray">
										Use the form to tell us what you are building. If you already know your use case, add as much
										context as possible and we&apos;ll make the response faster and more specific.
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
										<h2 className="mt-4 text-3xl !font-normal text-white md:text-4xl">
											Tell us what you need from Witzo
										</h2>
										<p className="mt-4 max-w-xl text-base leading-relaxed text-VariantGray">
											Share your site, your plan, or the customer workflow you want to automate. We&apos;ll get back to
											you with the right next step.
										</p>

										<div className="mt-10 rounded-[5px] border border-[#202026] bg-black/30 p-6 shadow-[0_24px_70px_rgba(0,0,0,0.32)] md:p-8">
											<ContactForm />
										</div>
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
