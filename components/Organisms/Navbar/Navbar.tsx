"use client";

import AnimatedButton from "@/components/Atoms/AnimatedButton/animatedButton";
import AuthModal from "@/components/Molecules/AuthModal/AuthModal";
import { Button } from "@/components/ui/button";
import { IMAGE_URLS } from "@/constants/images.constants";
import { useAuth } from "@/providers/AuthProvider";
import { ChevronDown } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { usePathname, useRouter, useSearchParams } from "next/navigation";
import { useEffect, useState } from "react";
import { toast } from "sonner";

const navLinks = [
	{
		label: "Solutions",
		href: "#",
		dropdown: true,
		submenu: [
			{ icon: IMAGE_URLS.VOICE, label: "Voice Agents", href: "/ai-voice-agent" },
			{ icon: IMAGE_URLS.CHATAGENT, label: "Chat Agents", href: "/ai-chat-agent" },
			{ icon: IMAGE_URLS.E_COM, label: "E-commerce Ai Agent", href: "/ai-agent-ecommerce" },
		],
	},
	{ label: "Resources", href: "/blog" },
	{ label: "Pricing", href: "/pricing" },
	{ label: "Docs", href: "/help" },
];

export default function Navbar() {
	const [isMenuOpen, setIsMenuOpen] = useState(false);
	const [showMenu, setShowMenu] = useState(false);
	const [isWhiteBg, setIsWhiteBg] = useState(false);
	const [navTheme, setNavTheme] = useState<"light" | "dark" | "dark-text">("light");
	const [isAuthModalOpen, setIsAuthModalOpen] = useState(false);
	const [authMode, setAuthMode] = useState<"login" | "signup">("login");
	const [initialAuthEmail, setInitialAuthEmail] = useState("");
	const [initialAuthStep, setInitialAuthStep] = useState<"EMAIL" | "OTP">("EMAIL");
	const { isAuthenticated, logout, isLoading: isAuthLoading } = useAuth();
	const router = useRouter();
	const pathname = usePathname();
	const searchParams = useSearchParams();

	const toggleMenu = () => setIsMenuOpen((prev) => !prev);
	const closeMenu = () => {
		setIsMenuOpen(false);
	};

	useEffect(() => {
		const resolveTheme = (value: string | null): "light" | "dark" | "dark-text" => {
			if (value === "dark" || value === "dark-text") return value;
			return "light";
		};

		const updateThemeFromViewport = () => {
			// Probe below the fixed navbar and resolve theme from the nearest themed ancestor.
			const probeX = Math.floor(window.innerWidth / 2);
			const probeY = Math.min(window.innerHeight - 1, 110);
			const elementAtProbe = document.elementFromPoint(probeX, probeY) as HTMLElement | null;
			const themedContainer = elementAtProbe?.closest("[data-nav-theme]") as HTMLElement | null;
			setNavTheme(resolveTheme(themedContainer?.getAttribute("data-nav-theme") ?? null));
		};

		updateThemeFromViewport();

		// Watch for DOM updates that can change the themed container under the probe point.
		const mutationObserver = new MutationObserver((mutations) => {
			let shouldUpdateObservation = false;
			mutations.forEach((mutation) => {
				if (mutation.addedNodes.length > 0 || mutation.removedNodes.length > 0) {
					shouldUpdateObservation = true;
				}
			});

			if (shouldUpdateObservation) {
				updateThemeFromViewport();
			}
		});

		mutationObserver.observe(document.body, { childList: true, subtree: true });

		window.addEventListener("scroll", updateThemeFromViewport, { passive: true });
		window.addEventListener("resize", updateThemeFromViewport);

		return () => {
			mutationObserver.disconnect();
			window.removeEventListener("scroll", updateThemeFromViewport);
			window.removeEventListener("resize", updateThemeFromViewport);
		};
	}, []);

	useEffect(() => {
		const handleScroll = () => {
			if (window.scrollY > 20) {
				setIsWhiteBg(true);
			} else {
				setIsWhiteBg(false);
			}
		};

		window.addEventListener("scroll", handleScroll);
		// Initial check
		handleScroll();
		return () => window.removeEventListener("scroll", handleScroll);
	}, []);

	useEffect(() => {
		if (isMenuOpen) {
			setShowMenu(true);
		} else {
			const timeout = setTimeout(() => setShowMenu(false), 300);
			return () => clearTimeout(timeout);
		}
	}, [isMenuOpen, showMenu]);

	useEffect(() => {
		const error = searchParams.get("error");
		if (!error) {
			return;
		}

		const errorMessages: Record<string, string> = {
			google_auth_failed: "Google sign-in failed. Please try again.",
			google_email_not_verified: "Your Google email is not verified. Please verify it with Google and try again.",
			invalid_profile: "Google did not return a valid profile for sign-in.",
			oauth_failed: "Google sign-in could not be completed. Please try again.",
			invalid_redirect: "Google sign-in returned an invalid redirect. Please try again.",
			invalid_oauth_state: "Google sign-in session expired. Please try again.",
		};

		toast.error(errorMessages[error] || "Login failed. Please try again.");
		setAuthMode("login");
		setIsAuthModalOpen(true);

		const params = new URLSearchParams(searchParams.toString());
		params.delete("error");
		const nextQuery = params.toString();
		router.replace(nextQuery ? `${pathname}?${nextQuery}` : pathname, { scroll: false });
	}, [pathname, router, searchParams]);

	return (
		<>
			<div
				className={`fixed top-4 left-1/2 -translate-x-1/2 z-[999] transition-all duration-700 ease-in-out rounded-2xl
					${
						isWhiteBg
							? "w-[96%] xl:w-[100%] container-header bg-black/5 backdrop-blur-2xl drop-shadow-xl border border-white/10"
							: "w-full container bg-transparent border-transparent"
					}`}
			>
				<div
					className={`flex items-center justify-between rounded-full px-4 lg:px-0 py-3 lg:py-3  relative transition-colors duration-300
		  `}
				>
					<div
						className={`sub-menu absolute  h-[63px] md:h-[74px] left-0 rounded-full z-[9999] transition-colors duration-300
		 `}
					></div>

					<Link href="/" className="flex z-[9999] items-center gap-2" onClick={closeMenu}>
						<Image
							src={
								navTheme === "dark-text" || (isWhiteBg && pathname !== "/")
									? IMAGE_URLS.WITZO_LOGO_TEXT
									: IMAGE_URLS.HEADER_LOGO
							}
							alt="WITZO Logo"
							width={124}
							height={46}
							className="w-[100px] md:w-[150px]"
						/>
					</Link>

					{/* Desktop Links */}
					<ul
						className={`hidden lg:flex z-[9999] lg:w-[38%] xl:w-[52%] items-center justify-end lg:gap-6 xl:gap-10 text-black`}
					>
						{navLinks.map((link) => {
							const isActive = link.dropdown
								? link.submenu?.some((sub) => sub.href === pathname)
								: pathname === link.href;

							return (
								<li
									key={link.label}
									className={`relative group font-nunito text-base font-semibold ${
										isActive
											? "text-[#AA08FB]"
											: navTheme === "dark-text"
												? "text-black"
												: navTheme === "dark"
													? "text-white"
													: "text-[#D5D5D5]"
									}`}
								>
									{link.dropdown ? (
										<button type="button" className="flex items-center gap-1 rounded transition-colors cursor-default">
											{link.label}
											<ChevronDown
												size={20}
												strokeWidth={1.5}
												className="transition-transform group-hover:rotate-180"
											/>
										</button>
									) : (
										<Link href={link.href} className="flex items-center gap-1 rounded transition-colors">
											{link.label}
										</Link>
									)}

									{/* Desktop Dropdown on hover */}
									{link.dropdown && link.submenu && (
										<div className="absolute left-0 top-full z-[10000] pt-4 opacity-0 invisible group-hover:opacity-100 group-hover:visible transition duration-200 ease-in-out">
											<ul
												className={`py-2 px-2 w-[250px] rounded-2xl
												${isWhiteBg ? "bg-white text-black" : "bg-white/10 backdrop-blur-2xl text-black"}
											`}
											>
												{link.submenu.map((item) => {
													const isSubActive = pathname === item.href;
													return (
														<li key={item.label}>
															<Link
																href={item.href}
																className={`flex items-center gap-x-3 px-3 py-2 rounded-2xl hover:bg-white/20 ${
																	isSubActive ? "text-[#AA08FB]" : isWhiteBg ? "text-black" : "text-white"
																}`}
															>
																<Image
																	src={item.icon}
																	alt={item.label}
																	width={40}
																	height={40}
																	className="inline-block w-[30px]"
																/>
																{item.label}
															</Link>
														</li>
													);
												})}
											</ul>
										</div>
									)}
								</li>
							);
						})}
					</ul>
					{/* Desktop Buttons */}

					<div className="hidden lg:flex z-[9999] items-center gap-3">
						{!isAuthLoading &&
							(!isAuthenticated ? (
								<>
									<Button
										onClick={() => {
											setAuthMode("login");
											setIsAuthModalOpen(true);
										}}
										variant="link"
										className={navTheme === "dark-text" ? "!text-black hover:bg-black/5" : "!text-white"}
									>
										Login
									</Button>
									<Button
										onClick={() => {
											setAuthMode("signup");
											setIsAuthModalOpen(true);
										}}
										variant="premium"
									>
										Sign Up for free
									</Button>
								</>
							) : (
								<>
									<Button onClick={() => router.push("/dashboard")} variant="default">
										Dashboard
									</Button>
									<Button onClick={logout} variant="outline" className={isWhiteBg ? "!bg-black !text-white" : ""}>
										Logout
									</Button>
								</>
							))}
					</div>

					{/* Mobile Hamburger */}
					<div
						className={`lg:hidden flex text-sm py-2 z-[9999] gap-3 px-4 rounded-full border transition-colors duration-300
			${isWhiteBg ? "text-black border-gray-200 bg-white" : "text-white border-white bg-transparent"}`}
						aria-expanded={isMenuOpen}
						onClick={toggleMenu}
					>
						Menu
						<button className="flex flex-col justify-center items-start" aria-label="Toggle menu">
							<span
								className={`block w-4 h-[1px] mb-[5px] transition-transform ${isWhiteBg ? "bg-black" : "bg-white"} ${isMenuOpen ? "rotate-45 translate-y-1.5 w-6" : ""}`}
							></span>
							<span
								className={`block w-5 h-[1px] mb-[5px] transition-opacity ${isWhiteBg ? "bg-black" : "bg-white"} ${isMenuOpen ? "opacity-0" : ""}`}
							></span>
							<span
								className={`block w-6 h-[1px] transition-transform ${isWhiteBg ? "bg-black" : "bg-white"} ${isMenuOpen ? "-rotate-45 -translate-y-1.5" : ""}`}
							></span>
						</button>
					</div>

					{/* Mobile Menu */}
					<>
						{/* Overlay */}
						<div
							className={`fixed -top-4 left-0 w-full h-[100vh] bg-black/80 z-[9998] overflow-hidden transition-opacity duration-300 ${
								isMenuOpen ? "opacity-300 pointer-events-auto" : "opacity-0 pointer-events-none"
							}`}
							onClick={closeMenu}
							aria-label="Close menu overlay"
						></div>
						<div
							className={`fixed submenu top-18 origin-top-right px-5 right-5 w-[90%] border rounded-2xl flex flex-col items-center gap-4 pt-4 pb-6 lg:hidden z-[9999] backdrop-blur-[20px] transition-all duration-500  transform
			${isMenuOpen ? "opacity-100 scale-100 pointer-events-auto visible ease-out" : "opacity-0 invisible scale-[0.3] pointer-events-none ease-in"}
			${isWhiteBg ? "bg-white border-gray-200" : "bg-black/10 border-white/20"}`}
						>
							<ul className="flex flex-col gap-2 w-full">
								{navLinks.map((link, idx) => {
									const isActive = link.dropdown
										? link.submenu?.some((sub) => sub.href === pathname)
										: pathname === link.href;

									return (
										<li key={link.label} className="w-full">
											{link.dropdown ? (
												<div
													className={`block py-2 text-lg font-light rounded ${isActive ? "text-[#AA08FB]" : isWhiteBg ? "text-black" : "text-white"}`}
												>
													{link.label}
												</div>
											) : (
												<Link
													href={link.href}
													className={`block py-2 text-lg font-light rounded ${isActive ? "text-[#AA08FB]" : isWhiteBg ? "text-black hover:bg-gray-200" : "text-white hover:bg-black"}`}
													onClick={closeMenu}
												>
													{link.label}
												</Link>
											)}

											{/* Show submenu if exists */}
											{link.dropdown && link.submenu && (
												<ul className="ml-0 flex flex-col gap-1">
													{link.submenu.map((item) => {
														const isSubActive = pathname === item.href;
														return (
															<li key={item.label}>
																<Link
																	href={item.href}
																	className={`block px-2 py-1 text-[15px] font-normal rounded ${isSubActive ? "text-[#AA08FB]" : isWhiteBg ? "text-black hover:bg-gray-200" : "text-white hover:bg-black"}`}
																	onClick={closeMenu}
																>
																	{item.label}
																</Link>
															</li>
														);
													})}
												</ul>
											)}
											{idx !== navLinks.length - 1 && (
												<div
													className={`my-1 h-px w-[70%] ${isWhiteBg ? "bg-gradient-to-r from-black/30 to-transparent " : "bg-gradient-to-r from-white/50 to-transparent "}`}
												/>
											)}
										</li>
									);
								})}
							</ul>

							<div className="flex flex-col gap-4 w-full items-start lg:items-center">
								{!isAuthLoading &&
									(!isAuthenticated ? (
										<>
											<AnimatedButton
												onClick={() => {
													setAuthMode("signup");
													setIsAuthModalOpen(true);
													closeMenu();
												}}
												variant="filled"
											>
												Sign Up for free
											</AnimatedButton>
											<AnimatedButton
												onClick={() => {
													setAuthMode("login");
													setIsAuthModalOpen(true);
													closeMenu();
												}}
												variant="outline"
												className={
													isWhiteBg ? "!bg-black !text-white w-[208px] justify-center" : "w-[208px] justify-center"
												}
											>
												Login
											</AnimatedButton>
										</>
									) : (
										<>
											<AnimatedButton onClick={() => router.push("/dashboard")} variant="filled">
												Dashboard
											</AnimatedButton>
											<AnimatedButton
												onClick={() => {
													logout();
													closeMenu();
												}}
												variant="outline"
												className={
													isWhiteBg ? "!bg-black !text-white w-[208px] justify-center" : "w-[208px] justify-center"
												}
											>
												Logout
											</AnimatedButton>
										</>
									))}
							</div>
						</div>
					</>
				</div>
			</div>

			{/* Auth Modal */}
			<AuthModal
				isOpen={isAuthModalOpen}
				onClose={() => {
					setIsAuthModalOpen(false);
					setInitialAuthEmail("");
					setInitialAuthStep("EMAIL");
				}}
				mode={authMode}
				initialEmail={initialAuthEmail}
				initialStep={initialAuthStep}
			/>
		</>
	);
}
