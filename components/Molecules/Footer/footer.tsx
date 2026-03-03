"use client";
import { IMAGE_URLS } from "@/constants/images.constants";
import Image from "next/image";
import Link from "next/link";
import ShinyText from "@/components/ShinyText";
import { Button } from "@/components/ui/button";

const QUICK_LINKS = [
	{ label: "Home", href: "/" },
	{ label: "Chat agent", href: "/ai-chat-agent" },
	{ label: "Voice Agent", href: "/ai-voice-agent" },
	{ label: "Pricing", href: "/pricing" },
];

const RESOURCES = [
	{ label: "About us", href: "/about-us" },
	{ label: "Pricing", href: "/pricing" },
	{ label: "Terms & condition", href: "/terms-and-conditions" },
];

const SOCIAL_LINKS = [
	{ label: "Instagram", href: "https://www.instagram.com/witzo.ai" },
	{ label: "LinkedIn", href: "https://www.linkedin.com/company/witzo-ai/" },
];

export default function Footer() {
	return (
		<div className="bg-VariantBlack border-t border-[#202026] pb-10">
			<footer className="w-full text-white border-b border-[#202026] relative z-0" data-nav-theme="dark">
				<div className="container">
					<div className="grid grid-cols-1 p-[48px] pr-0 md:grid-cols-12 justify-between border-x border-[#202026]">
						{/* Company Info - Column 1-6 */}
						<div className="md:col-span-6 flex flex-col">
							<div className="mb-5">
								<Image src={IMAGE_URLS.FOOTER_LOGO} alt="WITZO" width={200} height={60} className="h-14 w-auto" />
							</div>
							<p className="text-VariantGray text-base max-w-[350px]">
								Witzo - AI agent development company builds custom multi-agent systems & AI chatbots for sales |
								marketing | lead gen | booking | content creation.
							</p>
							<div className="mt-[65px]">
								<p className="text-VariantGray">Copyright {new Date().getFullYear()}@Witzo</p>
							</div>
						</div>

						{/* Quick Links - Column 7-8 */}
						<div className="md:col-span-2">
							<h3 className="text-white text-xl font-medium mb-8">Quick Links</h3>
							<ul className="space-y-4">
								{QUICK_LINKS.map((link) => (
									<li key={link.label}>
										<Link
											href={link.href}
											className="text-gray-400 hover:text-white transition-colors duration-200 text-base"
										>
											{link.label}
										</Link>
									</li>
								))}
							</ul>
						</div>

						{/* Resources - Column 9-10 */}
						<div className="md:col-span-2">
							<h3 className="text-white text-xl font-medium mb-8">Resources</h3>
							<ul className="space-y-4">
								{RESOURCES.map((link) => (
									<li key={link.label}>
										<Link
											href={link.href}
											className="text-gray-400 hover:text-white transition-colors duration-200 text-base"
										>
											{link.label}
										</Link>
									</li>
								))}
							</ul>
						</div>

						{/* Socials - Column 11-12 */}
						<div className="md:col-span-2">
							<h3 className="text-white text-xl font-medium mb-8">Socials</h3>
							<ul className="space-y-4">
								{SOCIAL_LINKS.map((link) => (
									<li key={link.label}>
										<a
											href={link.href}
											target="_blank"
											rel="noopener noreferrer"
											className="text-gray-400 hover:text-white transition-colors duration-200 text-base"
										>
											{link.label}
										</a>
									</li>
								))}
							</ul>
						</div>
					</div>
				</div>
			</footer>
		</div>
	);
}
