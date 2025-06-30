"use client";

import React, { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import logo from "@/public/assets/logo.svg";
import { ChevronDown } from "lucide-react";
import AnimatedButton from "@/components/Atoms/AnimatedButton/animatedButton";

const navLinks = [
	{ label: "About", href: "#" },
	{ label: "Products", href: "#", dropdown: true },
	{ label: "Resources", href: "#" },
];

export default function Navbar() {
	const [isMenuOpen, setIsMenuOpen] = useState(false);
	const toggleMenu = () => setIsMenuOpen((prev) => !prev);
	const closeMenu = () => setIsMenuOpen(false);

	return (
		<div className="container !bg-transparent fixed top-4 left-1/2 -translate-x-1/2 z-[9999]">
			<div className="flex items-center justify-between bg-white rounded-full z-50 px-8 py-3">
				<Link href="/" className="flex items-center gap-2" onClick={closeMenu}>
					<Image src={logo} alt="WITZO Logo" width={124} height={46} />
				</Link>
				{/* Desktop Links */}
				<ul className="hidden md:flex items-center gap-14">
					{navLinks.map((link) => (
						<li key={link.label} className="relative group font-nunito text-base group font-semibold text-[#01091A]">
							<Link href={link.href} className="flex items-center gap-1 rounded transition-colors" onClick={closeMenu}>
								{link.label}
								{link.dropdown && (
									<span className="ml-1">
										<ChevronDown size={20} strokeWidth={1.5} className="group-hover:rotate-180  transition-all" />
									</span>
								)}
							</Link>
						</li>
					))}
				</ul>
				{/* Desktop Buttons */}
				<div className="hidden md:flex items-center gap-2">
					<AnimatedButton variant="filled">Request for Demo</AnimatedButton>

					<AnimatedButton variant="outline2">Contact us</AnimatedButton>
				</div>
				{/* Hamburger Icon */}
				<button
					className="md:hidden flex flex-col justify-center items-center w-10 h-10 rounded-full border border-black/10"
					aria-label="Toggle menu"
					aria-expanded={isMenuOpen}
					onClick={toggleMenu}
				>
					<span
						className={`block w-6 h-0.5 bg-black mb-1 transition-transform ${isMenuOpen ? "rotate-45 translate-y-1.5" : ""}`}
					></span>
					<span className={`block w-6 h-0.5 bg-black mb-1 transition-opacity ${isMenuOpen ? "opacity-0" : ""}`}></span>
					<span
						className={`block w-6 h-0.5 bg-black transition-transform ${isMenuOpen ? "-rotate-45 -translate-y-1.5" : ""}`}
					></span>
				</button>
				{/* Mobile Menu */}
				{isMenuOpen && (
					<div className="absolute top-14 left-0 w-full bg-white border border-black/10 rounded-2xl shadow-lg flex flex-col items-center gap-4 py-6 md:hidden animate-fade-in z-40">
						<ul className="flex flex-col gap-4 w-full items-center">
							{navLinks.map((link) => (
								<li key={link.label} className="w-full text-center">
									<Link
										href={link.href}
										className="block px-4 py-2 text-base font-medium hover:bg-gray-100 rounded"
										onClick={closeMenu}
									>
										{link.label}
									</Link>
								</li>
							))}
						</ul>
						<div className="flex flex-col gap-2 w-full items-center">
							<Link
								href="#"
								className="bg-black text-white px-4 py-2 rounded-full text-xs font-semibold w-4/5 text-center"
								onClick={closeMenu}
							>
								Request for Demo <span aria-hidden>→</span>
							</Link>
							<Link
								href="#"
								className="border border-black/20 px-4 py-2 rounded-full text-xs font-semibold w-4/5 text-center"
								onClick={closeMenu}
							>
								Contact us
							</Link>
						</div>
					</div>
				)}
			</div>
		</div>
	);
}
