"use client";

import { IMAGE_URLS } from "@/constants/images.constants";
import { Facebook, Instagram, Linkedin } from "lucide-react";
import Image from "next/image";
import Link from "next/link";

const QUICK_LINKS = [
	{ label: "Chat agent", href: "/ai-chat-agent" },
	{ label: "Voice Agent", href: "/ai-voice-agent" },
	{ label: "Pricing", href: "/pricing" },
	{ label: "Contact Us", href: "/contact-us" },
];

const RESOURCES = [
	{ label: "Terms & Conditions", href: "/terms-and-conditions" },
	{ label: "Privacy Policy", href: "/privacy-policy" },
	{ label: "Cookies Policy", href: "/cookies-policy" },
	{ label: "Refund Policy", href: "/refund-policy" },
];

const SOCIAL_LINKS = [
	{
		label: "LinkedIn",
		href: "https://www.linkedin.com/company/witzo-ai/",
		icon: <Linkedin size={18} strokeWidth={2.2} />,
	},
	{
		label: "X",
		href: "#",
		icon: <span className="text-[18px] font-semibold leading-none">X</span>,
	},
	{
		label: "Instagram",
		href: "https://www.instagram.com/witzo.ai",
		icon: <Instagram size={18} strokeWidth={2.2} />,
	},
	{
		label: "Facebook",
		href: "#",
		icon: <Facebook size={18} strokeWidth={2.2} />,
	},
];

export default function Footer() {
	return (
		<footer className="bg-black text-white" data-nav-theme="dark">
			<div className="h-[3px] w-full bg-[linear-gradient(90deg,rgba(255,255,255,0)_0%,rgba(255,255,255,0.18)_18%,rgba(255,255,255,0.18)_82%,rgba(255,255,255,0)_100%)]" />
			<div className="container">
				<div className="flex min-h-[520px] flex-col justify-between px-6 py-12 md:px-10 md:py-14 lg:px-14 lg:py-16">
					<div className="grid grid-cols-1 gap-14 lg:grid-cols-[minmax(0,1.2fr)_minmax(320px,0.9fr)] lg:gap-10">
						<div className="flex flex-col gap-8">
							<Link href="/" className="inline-flex w-fit">
								<Image src={IMAGE_URLS.FOOTER_LOGO} alt="Witzo" width={110} height={34} className="h-8 w-auto" />
							</Link>

							<div className="flex items-center gap-2">
								{SOCIAL_LINKS.map((item) => (
									<a
										key={item.label}
										href={item.href}
										target="_blank"
										rel="noopener noreferrer"
										aria-label={item.label}
										className="flex h-12 w-12 items-center justify-center rounded-full border border-white/10 bg-white/10 text-white/80 transition-colors duration-200 hover:bg-white hover:text-black"
									>
										{item.icon}
									</a>
								))}
							</div>
						</div>

						<div className="grid grid-cols-2 gap-10 sm:max-w-[360px] sm:justify-self-end">
							<div>
								<p className="mb-7! inline-block text-[16px] font-medium text-white/65">Quick Links</p>
								<ul className="space-y-3">
									{QUICK_LINKS.map((link) => (
										<li key={link.label}>
											<Link
												href={link.href}
												className="text-[16px] text-white/85 transition-colors hover:text-[#ff4da6]"
											>
												{link.label}
											</Link>
										</li>
									))}
								</ul>
							</div>

							<div>
								<p className="mb-7! inline-block text-[16px] font-medium text-white/65">Resources</p>
								<ul className="space-y-3">
									{RESOURCES.map((link) => (
										<li key={link.label}>
											<Link
												href={link.href}
												className="text-[16px] text-white/85 transition-colors hover:text-[#ff4da6]"
											>
												{link.label}
											</Link>
										</li>
									))}
								</ul>
							</div>
						</div>
					</div>

					<div className="pt-16 md:pt-20">
						<p className="max-w-[760px] text-[34px] font-medium italic leading-[1.28] tracking-[-0.03em] text-white sm:text-[40px] lg:text-[46px]">
							Witzo - AI agent development company
							<br />
							builds custom multi-agent systems &
							<br />
							AI chatbots for <span className="text-[#ff2f92]">sales</span>
						</p>
						<p className="mt-8 text-[11px] text-white/45">&copy; 2026 Witzo. All rights reserved.</p>
					</div>
				</div>
			</div>
		</footer>
	);
}
