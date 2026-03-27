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

					<div id="contact-us-form" className="relative max-w-3xl mx-auto">
						<div className="absolute -inset-4 rounded-[40px] bg-brand-gradient opacity-[0.03] blur-xl" />
						<div className="relative rounded-3xl border border-[#F3F4F6] shadow-sm bg-white p-4 md:p-6">
							<h2 className="mt-3 text-3xl font-semibold text-center text-black">Get in Touch</h2>

							<div className="mt-10">
								<ContactForm variant="light" />
							</div>
						</div>
					</div>
				</div>
			</section>
		</div>
	);
};

export default ContactPage;
