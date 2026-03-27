"use client";

import { IMAGE_URLS } from "@/constants/images.constants";
import { animate, motion, useMotionValue, useTransform } from "framer-motion";
import { Facebook, Instagram, Linkedin } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { useEffect, useState } from "react";

const QUICK_LINKS = [
	{ label: "Pricing", href: "/pricing" },
	{ label: "Contact Us", href: "/contact-us" },
	{ label: "Docs", href: "/help" },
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
		icon: (
			<>
				<svg xmlns="http://www.w3.org/2000/svg" width="17" height="16" viewBox="0 0 17 16" fill="none">
					<path
						d="M3.5072 1.75447C3.50696 2.21956 3.32199 2.6655 2.99296 2.9942C2.66393 3.3229 2.2178 3.50743 1.75272 3.5072C1.28764 3.50696 0.841696 3.32199 0.512997 2.99296C0.184298 2.66393 -0.000232322 2.2178 2.19517e-07 1.75272C0.000232761 1.28764 0.185209 0.841696 0.514237 0.512997C0.843265 0.184298 1.28939 -0.000232322 1.75447 2.19517e-07C2.21956 0.000232761 2.6655 0.185209 2.9942 0.514237C3.3229 0.843265 3.50743 1.28939 3.5072 1.75447ZM3.5598 4.80574H0.0526081V15.7833H3.5598V4.80574ZM9.10117 4.80574H5.61151V15.7833H9.0661V10.0227C9.0661 6.8136 13.2484 6.51549 13.2484 10.0227V15.7833H16.7118V8.83024C16.7118 3.42039 10.5216 3.62206 9.0661 6.27876L9.10117 4.80574Z"
						fill="white"
					/>
				</svg>
			</>
		),
	},
	{
		label: "X",
		href: "https://x.com/WitzoAI",
		icon: (
			<>
				<svg xmlns="http://www.w3.org/2000/svg" width="16" height="14" viewBox="0 0 16 14" fill="none">
					<path
						d="M11.9831 0H14.3167L9.2191 5.84101L15.2166 13.7906H10.5212L6.84096 8.97019L2.63465 13.7906H0.298898L5.75079 7.54092L0 0.00108689H4.81497L8.13654 4.4063L11.9831 0ZM11.1625 12.3907H12.4559L4.10849 1.32711H2.7216L11.1625 12.3907Z"
						fill="white"
					/>
				</svg>
			</>
		),
	},
	{
		label: "Instagram",
		href: "https://www.instagram.com/witzo.ai",
		icon: (
			<>
				<svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 20 20" fill="none">
					<path
						d="M0.876801 9.64494C0.876801 5.51199 0.876801 3.44459 2.16062 2.16077C3.44444 0.876953 5.51091 0.876953 9.64479 0.876953C13.7777 0.876953 15.8451 0.876953 17.129 2.16077C18.4128 3.44459 18.4128 5.51107 18.4128 9.64494C18.4128 13.7779 18.4128 15.8453 17.129 17.1291C15.8451 18.4129 13.7787 18.4129 9.64479 18.4129C5.51184 18.4129 3.44444 18.4129 2.16062 17.1291C0.876801 15.8453 0.876801 13.7788 0.876801 9.64494Z"
						stroke="white"
						stroke-width="1.7536"
						stroke-linejoin="round"
					/>
					<path
						d="M13.7976 9.64447C13.7976 10.746 13.3601 11.8024 12.5812 12.5813C11.8023 13.3602 10.7459 13.7977 9.64438 13.7977C8.54287 13.7977 7.48647 13.3602 6.70758 12.5813C5.92869 11.8024 5.49112 10.746 5.49112 9.64447C5.49112 8.54296 5.92869 7.48656 6.70758 6.70767C7.48647 5.92879 8.54287 5.49121 9.64438 5.49121C10.7459 5.49121 11.8023 5.92879 12.5812 6.70767C13.3601 7.48656 13.7976 8.54296 13.7976 9.64447Z"
						stroke="white"
						stroke-width="1.7536"
					/>
					<path
						d="M14.7303 4.56836H14.7189"
						stroke="white"
						stroke-width="1.7536"
						stroke-linecap="round"
						stroke-linejoin="round"
					/>
				</svg>
			</>
		),
	},
	{
		label: "Facebook",
		href: "https://www.facebook.com/witzoai",
		icon: (
			<>
				<svg xmlns="http://www.w3.org/2000/svg" width="10" height="18" viewBox="0 0 10 18" fill="none">
					<path
						d="M6.13759 10.0832H8.32959L9.20639 6.57599H6.13759V4.82239C6.13759 3.91929 6.13759 3.0688 7.89119 3.0688H9.20639V0.122752C8.92055 0.0850496 7.84121 0 6.70137 0C4.32086 0 2.6304 1.45286 2.6304 4.12095V6.57599H0V10.0832H2.6304V17.536H6.13759V10.0832Z"
						fill="white"
					/>
				</svg>
			</>
		),
	},
];

const HIGHLIGHT_WORDS = ["customer interactions.", "lead generation."];

export default function Footer() {
	const [highlightIndex, setHighlightIndex] = useState(0);
	const rotateX = useMotionValue(0);
	const translateY = useMotionValue(0);
	const transformValue = useTransform(
		[rotateX, translateY],
		([latestRotateX, latestTranslateY]) => `translateY(${latestTranslateY}px) rotateX(${latestRotateX}deg)`,
	);

	useEffect(() => {
		let timeoutId: number | undefined;

		const runFlip = async () => {
			await Promise.all([
				animate(rotateX, 90, { duration: 0.22, ease: [0.22, 1, 0.36, 1] }),
				animate(translateY, -18, { duration: 0.22, ease: [0.22, 1, 0.36, 1] }),
			]);

			setHighlightIndex((prev) => (prev + 1) % HIGHLIGHT_WORDS.length);
			rotateX.set(-90);
			translateY.set(18);

			await Promise.all([
				animate(rotateX, 0, { duration: 0.32, ease: [0.22, 1, 0.36, 1] }),
				animate(translateY, 0, { duration: 0.32, ease: [0.22, 1, 0.36, 1] }),
			]);

			timeoutId = window.setTimeout(runFlip, 1700);
		};

		timeoutId = window.setTimeout(runFlip, 1700);

		return () => {
			if (timeoutId) {
				window.clearTimeout(timeoutId);
			}
		};
	}, [rotateX, translateY]);

	return (
		<footer className="bg-black text-white" data-nav-theme="dark">
			<div className="h-[2px] w-7/12 mx-auto bg-[linear-gradient(90deg,rgba(255,255,255,0)_0%,rgba(255,255,255,0.18)_18%,rgba(255,255,255,0.18)_82%,rgba(255,255,255,0)_100%)]" />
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
										className="flex h-12 w-12 items-center justify-center rounded-full border border-white/10 hover:border-white/20 bg-white/10 text-white/80 transition-colors duration-200 hover:text-black"
									>
										{item.icon}
									</a>
								))}
							</div>
						</div>

						<div className="grid grid-cols-2 gap-10 sm:max-w-[360px] sm:justify-self-end">
							<div>
								<p className="mb-7! inline-block text-[18px] font-medium text-white/65">Quick Links</p>
								<ul className="space-y-3">
									{QUICK_LINKS.map((link) => (
										<li key={link.label}>
											<Link
												href={link.href}
												className="text-[16px] text-white/85 transition-colors hover:text-white/95"
											>
												{link.label}
											</Link>
										</li>
									))}
								</ul>
							</div>

							<div>
								<p className="mb-7! inline-block text-[18px] font-medium text-white/65">Resources</p>
								<ul className="space-y-3">
									{RESOURCES.map((link) => (
										<li key={link.label}>
											<Link
												href={link.href}
												className="text-[16px] text-white/85 transition-colors hover:text-white/95"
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
						<p className="text-[34px] font-medium italic leading-[1.5] tracking-[-0.03em] text-white sm:text-[40px] lg:text-[46px]">
							Witzo is an AI agent platform that enables
							<br />
							businesses to build and deploy chat agents
							<br /> to automate{" "}
							<span className="relative inline-flex min-w-[15ch] align-baseline [perspective:900px]">
								<motion.span
									style={{
										transformOrigin: "center center -14px",
										transformStyle: "preserve-3d",
										transform: transformValue,
									}}
									className="bg-[linear-gradient(120.43deg,_#7F0AF4_-29.06%,_#F3464C_87.17%)] bg-clip-text text-transparent will-change-transform"
								>
									{HIGHLIGHT_WORDS[highlightIndex]}
								</motion.span>
							</span>
						</p>
						<p className="mt-8 text-[14px] text-white/45">&copy; 2026 Witzo. All rights reserved.</p>
					</div>
				</div>
			</div>
		</footer>
	);
}
