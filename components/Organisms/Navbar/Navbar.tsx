"use client";

import AnimatedButton from "@/components/Atoms/AnimatedButton/animatedButton";
import { Button } from "@/components/ui/button";
import { IMAGE_URLS } from "@/constants/images.constants";
import { useAuth } from "@/providers/AuthProvider";
import { ChevronDown, X } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { usePathname, useRouter, useSearchParams } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { toast } from "sonner";

type NavLinkItem = {
	label: string;
	href: string;
	dropdown?: boolean;
	submenu?: Array<{
		icon: string;
		label: string;
		href: string;
	}>;
};

const navLinks: NavLinkItem[] = [{ label: "Pricing", href: "/pricing" }];

export default function Navbar() {
	const [isMenuOpen, setIsMenuOpen] = useState(false);
	const [showMenu, setShowMenu] = useState(false);
	const [isWhiteBg, setIsWhiteBg] = useState(false);
	const [isDesktopStickyVisible, setIsDesktopStickyVisible] = useState(true);
	const [useDesktopFloatingNav, setUseDesktopFloatingNav] = useState(false);
	const [navbarHeight, setNavbarHeight] = useState(0);
	const [isTopLabelVisible, setIsTopLabelVisible] = useState(true);
	const navbarRef = useRef<HTMLDivElement>(null);
	const { isAuthenticated, logout, isLoading: isAuthLoading } = useAuth();
	const router = useRouter();
	const pathname = usePathname();
	const searchParams = useSearchParams();

	const toggleMenu = () => setIsMenuOpen((prev) => !prev);
	const closeMenu = () => {
		setIsMenuOpen(false);
	};

	useEffect(() => {
		let lastScrollY = window.scrollY;

		const handleScroll = () => {
			const currentScrollY = window.scrollY;
			const isDesktop = window.innerWidth >= 1024;

			if (navbarRef.current && currentScrollY <= 200) {
				const height = navbarRef.current.offsetHeight;
				if (height > 0) {
					setNavbarHeight(height);
				}
			}

			setIsWhiteBg(currentScrollY > 12);

			if (!isDesktop) {
				setIsDesktopStickyVisible(true);
				setUseDesktopFloatingNav(false);
				lastScrollY = currentScrollY;
				return;
			}

			if (currentScrollY <= 200) {
				setUseDesktopFloatingNav(false);
				setIsDesktopStickyVisible(true);
				lastScrollY = currentScrollY;
				return;
			}

			setUseDesktopFloatingNav(true);

			if (currentScrollY <= 12) {
				setIsDesktopStickyVisible(true);
			} else if (currentScrollY < lastScrollY) {
				setIsDesktopStickyVisible(true);
			} else if (currentScrollY > lastScrollY) {
				setIsDesktopStickyVisible(false);
			}

			lastScrollY = currentScrollY;
		};

		window.addEventListener("scroll", handleScroll);
		window.addEventListener("resize", handleScroll);
		// Initial measurement
		setTimeout(handleScroll, 100);
		handleScroll();
		return () => {
			window.removeEventListener("scroll", handleScroll);
			window.removeEventListener("resize", handleScroll);
		};
	}, []);

	useEffect(() => {
		const isDismissed = sessionStorage.getItem("top-label-dismissed");
		if (isDismissed === "true") {
			setIsTopLabelVisible(false);
		}
	}, []);

	const handleCloseTopLabel = () => {
		setIsTopLabelVisible(false);
		sessionStorage.setItem("top-label-dismissed", "true");
	};

	useEffect(() => {
		if (navbarRef.current && !useDesktopFloatingNav) {
			setNavbarHeight(navbarRef.current.offsetHeight);
		}
	}, [isTopLabelVisible, useDesktopFloatingNav]);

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
		router.push("/login");

		const params = new URLSearchParams(searchParams.toString());
		params.delete("error");
		const nextQuery = params.toString();
		router.replace(nextQuery ? `${pathname}?${nextQuery}` : pathname, { scroll: false });
	}, [pathname, router, searchParams]);

	return (
		<div
			style={{
				height: useDesktopFloatingNav && window.innerWidth >= 1024 ? `${navbarHeight}px` : "auto",
			}}
		>
			<div
				ref={navbarRef}
				className={`${useDesktopFloatingNav ? "sticky lg:fixed" : "sticky lg:static"} top-0 left-0 right-0 z-[999] transition-transform duration-300 ease-out ${
					isDesktopStickyVisible ? "translate-y-0" : "lg:-translate-y-full"
				}`}
			>
				{isTopLabelVisible && (
					<div
						className={`top-label-section starSweepAuto bg-[linear-gradient(90deg,#7A08FA_-46.04%,#F4464B_137.5%)] relative ${
							useDesktopFloatingNav ? "lg:hidden" : ""
						}`}
					>
						<p className="text-white text-[10px] md:text-[14px] py-2.5 font-medium text-center mb-0!">
							Get your AI support system live for free.{" "}
							<Link href={"/signup"} className="underline">
								Start Exploring
							</Link>
						</p>
						<button
							onClick={handleCloseTopLabel}
							className="absolute right-4 top-1/2 -translate-y-1/2 text-white/80 hover:text-white transition-colors"
							aria-label="Close announcement"
						>
							<X size={18} strokeWidth={2.5} />
						</button>
					</div>
				)}
				<div
					className={`w-full z-[999] transition-all duration-500 ease-in-out ${isWhiteBg ? "shadow-[0_14px_40px_rgba(0,0,0,0.08)]" : ""}`}
				>
					<div
						className={`flex items-center justify-between bg-white px-4 lg:px-12 xl:px-30 py-3 relative transition-all duration-300 ${isWhiteBg ? "backdrop-blur-md" : ""}`}
					>
						<div className="flex gap-10 xl:gap-15 items-center">
							<Link href="/" className="flex z-[9999] items-center gap-2" onClick={closeMenu}>
								<Image
									src={IMAGE_URLS.WITZO_BLACK_TEXT}
									alt="WITZO Logo"
									width={124}
									height={46}
									className="w-[100px] object-contain md:w-[130px]"
								/>
							</Link>

							{/* <ul className="hidden lg:flex z-[9999] items-center justify-end lg:gap-6 xl:gap-10 text-black">
								{navLinks.map((link) => {
									const isActive = link.dropdown
										? link.submenu?.some((sub) => sub.href === pathname)
										: pathname === link.href;

									return (
										<li
											key={link.label}
											className={`relative group font-display text-base font-semibold ${isActive ? "text-[#AA08FB]" : "text-black"}`}
										>
											{link.dropdown ? (
												<button
													type="button"
													className="flex items-center gap-1 rounded transition-colors cursor-default"
												>
													{link.label}
													<ChevronDown
														size={20}
														strokeWidth={1.5}
														className="transition-transform group-hover:rotate-180"
													/>
												</button>
											) : (
												<Link
													href={link.href}
													className="flex items-center gap-1 rounded transition-colors hover:text-[#AF2CB8]"
												>
													{link.label}
												</Link>
											)}

											{link.dropdown && link.submenu && (
												<div className="absolute left-0 top-full z-[10000] pt-4 opacity-0 invisible group-hover:opacity-100 group-hover:visible transition duration-200 ease-in-out">
													<ul className="py-2 px-2 w-[250px] rounded-2xl bg-white text-black border border-black/8 shadow-[0_18px_40px_rgba(0,0,0,0.08)]">
														{link.submenu.map((item) => {
															const isSubActive = pathname === item.href;
															return (
																<li key={item.label}>
																	<Link
																		href={item.href}
																		className={`flex items-center gap-x-3 px-3 py-2 rounded-2xl hover:bg-[#f7f2ff] ${
																			isSubActive ? "text-[#AA08FB]" : "text-black"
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
							</ul> */}
						</div>

						<div className="hidden lg:flex z-[9999] items-center gap-3">
							<Button
								onClick={() => router.push("/pricing")}
								variant="link"
								className="text-black font-semibold! hover:text-[#9A18CC]"
							>
								Pricing
							</Button>

							{!isAuthLoading &&
								(!isAuthenticated ? (
									<>
										<div className="p-[1px] rounded-full scale-[0.93] bg-gradient-to-b from-[#AE22AF] to-[#DD3B6D] inline-block">
											<Button
												onClick={() => router.push("/login")}
												variant="link"
												className="font-semibold rounded-full bg-white text-[#AE22AF]"
											>
												Log In
											</Button>
										</div>
										<Button onClick={() => router.push("/signup")} className="h-[46px]" variant="premium">
											Start For Free
										</Button>
									</>
								) : (
									<>
										<Button onClick={() => router.push("/dashboard")} variant="default">
											Dashboard
										</Button>
										<Button onClick={logout} variant="outline" className="!bg-black !text-white">
											Logout
										</Button>
									</>
								))}
						</div>

						{/* Mobile Hamburger */}
						<div
							className="lg:hidden flex text-sm py-2 z-[9999] gap-3 px-4 rounded-full border border-gray-200 bg-white text-black transition-colors duration-300"
							aria-expanded={isMenuOpen}
							onClick={toggleMenu}
						>
							<button className="flex flex-col justify-center items-start" aria-label="Toggle menu">
								<span
									className={`block w-4 h-[1px] mb-[5px] transition-transform bg-black ${isMenuOpen ? "rotate-45 translate-y-1.5 w-6" : ""}`}
								></span>
								<span
									className={`block w-5 h-[1px] mb-[5px] transition-opacity bg-black ${isMenuOpen ? "opacity-0" : ""}`}
								></span>
								<span
									className={`block w-6 h-[1px] transition-transform bg-black ${isMenuOpen ? "-rotate-45 -translate-y-1.5" : ""}`}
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
								className={`fixed submenu top-25 origin-top-right px-5 right-5 w-[90%] border rounded-2xl flex flex-col items-center gap-4 pt-4 pb-6 lg:hidden z-[9999] bg-white border-gray-200 backdrop-blur-[20px] transition-all duration-500 transform
			${isMenuOpen ? "opacity-100 scale-100 pointer-events-auto visible ease-out" : "opacity-0 invisible scale-[0.3] pointer-events-none ease-in"}`}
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
														className={`block py-2 text-lg font-light rounded ${isActive ? "text-[#AA08FB]" : "text-black"}`}
													>
														{link.label}
													</div>
												) : (
													<Link
														href={link.href}
														className={`block py-2 text-lg font-light rounded ${isActive ? "text-[#AA08FB]" : "text-black hover:bg-gray-100"}`}
														onClick={closeMenu}
													>
														{link.label}
													</Link>
												)}

												{link.dropdown && link.submenu && (
													<ul className="ml-0 flex flex-col gap-1">
														{link.submenu.map((item) => {
															const isSubActive = pathname === item.href;
															return (
																<li key={item.label}>
																	<Link
																		href={item.href}
																		className={`block px-2 py-1 text-[15px] font-normal rounded ${isSubActive ? "text-[#AA08FB]" : "text-black hover:bg-gray-100"}`}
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
													<div className="my-1 h-px w-[70%] bg-linear-to-r from-black/20 to-transparent" />
												)}
											</li>
										);
									})}
								</ul>

								<div className="flex flex-col gap-4 w-full items-start lg:items-center">
									{!isAuthLoading &&
										(!isAuthenticated ? (
											<>
												<Button
													onClick={() => {
														router.push("/signup");
														closeMenu();
													}}
												>
													Start For Free
												</Button>
												<div className="p-[1px] rounded-full scale-[0.93] bg-gradient-to-b from-[#AE22AF] to-[#DD3B6D] inline-block">
													<Button
														onClick={() => router.push("/login")}
														variant="link"
														className="font-semibold rounded-full bg-white text-[#AE22AF]"
													>
														Log In
													</Button>
												</div>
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
													className="!bg-black text-white! w-[208px] justify-center"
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
			</div>
		</div>
	);
}
