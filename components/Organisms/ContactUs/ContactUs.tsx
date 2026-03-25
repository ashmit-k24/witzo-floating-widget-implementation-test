"use client";

import ContactForm from "@/components/Molecules/ContactForm/ContactForm";
import ShinyText from "@/components/ShinyText";
import { ArrowUpRight, Mail, Phone, Sparkles } from "lucide-react";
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
		<div className="relative overflow-hidden bg-white text-[#111827]">
			<section className="sec-padding relative z-10">
				<div className="container">
					{/* Form Section */}
					<div className="grid gap-16 lg:grid-cols-[0.45fr_0.55fr]">
						<div>
							<p className="text-sm font-bold uppercase text-black">What we discuss</p>
							<h2 className="mt-4 text-4xl font-semibold leading-tight text-black">
								Pricing, Integration, <br /> and <span className="text-gradient">Rollout Planning</span>
							</h2>
							<p className="mt-4 text-base leading-relaxed text-black/80">
								Use the form to tell us what you are building. If you already know your use case, add as much context as
								possible and we&apos;ll make the response faster and more specific.
							</p>

							<div className="mt-10 space-y-3">
								{reasonsToContact.map((reason) => (
									<div
										key={reason}
										className="flex items-center gap-3 rounded-xl border border-[#F3F4F6] bg-white px-5 py-4 text-sm font-medium text-[#4B5563] shadow-sm transition-all hover:border-[#7B09F8]/30 hover:shadow-md"
									>
										<div className="h-1.5 w-1.5 rounded-full bg-brand-gradient" />
										{reason}
									</div>
								))}
							</div>
						</div>

						<div id="contact-us-form" className="relative">
							<div className="absolute -inset-4 rounded-[40px] bg-brand-gradient opacity-[0.03] blur-xl" />
							<div className="relative rounded-3xl border border-[#F3F4F6] shadow-sm bg-white p-4 md:p-6">
								<h2 className="mt-3 text-3xl font-semibold text-black">Tell us what you need</h2>

								<div className="mt-10">
									<ContactForm variant="light" />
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
