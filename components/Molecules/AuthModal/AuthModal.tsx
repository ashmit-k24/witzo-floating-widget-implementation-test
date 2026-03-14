"use client";

import ShinyText from "@/components/ShinyText";
import { Button } from "@/components/ui/button";
import {
	Dialog,
	DialogContent,
	DialogDescription,
	DialogFooter,
	DialogHeader,
	DialogTitle,
} from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { InputOTP, InputOTPGroup, InputOTPSlot } from "@/components/ui/input-otp";
import { IMAGE_URLS } from "@/constants/images.constants";
import { useAuth } from "@/providers/AuthProvider";
import { useCSRF } from "@/providers/CSRFProvider";
import { getCurrentUser } from "@/providers/getCurrentUser";
import { useCreateRequestCode } from "@/providers/requestCode";
import { useVerifyOtp } from "@/providers/verifyOtp";
import { VerifyOtpResponse } from "@/types/auth";
import { Loader2, Lock } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { usePathname, useRouter, useSearchParams } from "next/navigation";
import { useCallback, useEffect, useRef, useState } from "react";
import { toast } from "sonner";

interface AuthModalProps {
	isOpen: boolean;
	onClose: () => void;
	mode?: "login" | "signup";
	initialEmail?: string;
	initialStep?: AuthStep;
}

type AuthStep = "EMAIL" | "OTP";
const DIALOG_CLOSE_DURATION_MS = 220;

export default function AuthModal({
	isOpen,
	onClose,
	mode = "login",
	initialEmail = "",
	initialStep = "EMAIL",
}: AuthModalProps) {
	const [step, setStep] = useState<AuthStep>("EMAIL");
	const [email, setEmail] = useState("");
	const [otp, setOtp] = useState("");
	const redirectTimeoutRef = useRef<number | null>(null);
	const router = useRouter();
	const pathname = usePathname();
	const searchParams = useSearchParams();

	// Hooks
	const { csrfToken, isLoading: isCSRFLoading } = useCSRF();
	const { login } = useAuth();
	const { mutate: requestCode, isPending: isRequestingCode } = useCreateRequestCode();
	const { mutate: verifyOtp, isPending: isVerifyingOtp } = useVerifyOtp();

	const authParam = searchParams.get("auth");
	const isLogin = authParam === "signup" ? false : authParam === "login" ? true : mode === "login";

	const toggleMode = useCallback(() => {
		const params = new URLSearchParams(searchParams.toString());
		if (isLogin) {
			params.set("auth", "signup");
		} else {
			params.set("auth", "login");
		}
		router.replace(`${pathname}?${params.toString()}`, { scroll: false });
	}, [isLogin, pathname, router, searchParams]);

	useEffect(() => {
		if (!isOpen) {
			return;
		}
		setStep(initialStep);
		setEmail(initialEmail);
	}, [initialEmail, initialStep, isOpen]);

	useEffect(() => {
		return () => {
			if (redirectTimeoutRef.current !== null) {
				window.clearTimeout(redirectTimeoutRef.current);
			}
		};
	}, []);

	const handleRequestCode = async (e: React.FormEvent) => {
		e.preventDefault();

		if (!email) {
			toast.error("Please enter your email address");
			return;
		}

		const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
		if (!emailRegex.test(email)) {
			toast.error("Please enter a valid email address");
			return;
		}

		requestCode(
			{ email },
			{
				onSuccess: (data) => {
					if (data?.success) {
						toast.success("Verification code sent to your email!");
						setStep("OTP");
					} else {
						toast.error(data?.message || "Failed to send verification code");
					}
				},
				onError: (error) => {
					toast.error(error.message || "Something went wrong. Please try again.");
				},
			},
		);
	};

	const handleVerifyOtp = async (e: React.FormEvent) => {
		e.preventDefault();

		if (!/^\d{6}$/.test(otp.trim())) {
			toast.error("Please enter a valid 6-digit verification code");
			return;
		}

		const onSuccess = async (data: VerifyOtpResponse) => {
			if (!data.success) {
				toast.error(data.message || "Invalid verification code");
				return;
			}

			try {
				const currentUser = await getCurrentUser();
				if (!currentUser) {
					toast.error("Unable to load user profile after login");
					return;
				}

				toast.success("Login successful!");
				login(currentUser, data.expiresIn);
				handleClose();
				// Let the close animation finish before the page unmounts, otherwise Radix can
				// try to clean up a portal node that Next.js already removed during navigation.
				redirectTimeoutRef.current = window.setTimeout(() => {
					router.push("/dashboard");
				}, DIALOG_CLOSE_DURATION_MS);
			} catch {
				toast.error("Unable to load user profile after login");
			}
		};

		const onError = (error: Error) => {
			toast.error(error.message || "Failed to verify code");
		};

		verifyOtp({ email, code: otp.trim() }, { onSuccess, onError });
	};

	const handleGoogleLogin = () => {
		// Redirect to Google OAuth endpoint
		window.location.href = "/api/auth/google";
	};

	const handleClose = () => {
		setEmail("");
		setOtp("");
		setStep("EMAIL");
		onClose();

		// Cleanup auth query params without resetting page scroll.
		if (!searchParams.has("auth")) {
			return;
		}

		const params = new URLSearchParams(searchParams.toString());
		params.delete("auth");
		params.delete("email");
		const nextQuery = params.toString();
		router.replace(nextQuery ? `${pathname}?${nextQuery}` : pathname, { scroll: false });
	};

	const handleOpenChange = (open: boolean) => {
		if (!open) {
			handleClose();
		}
	};

	const isPending = isRequestingCode || isVerifyingOtp;

	return (
		<Dialog open={isOpen} onOpenChange={handleOpenChange}>
			<DialogContent className="sm:max-w-[600px] bg-[#161616] border-1 border-[#585858] [&>button]:text-white [&>button]:hover:text-white">
				<DialogHeader>
					<Image
						src={IMAGE_URLS.WITZO_WHITE_EYES}
						width={70}
						height={70}
						alt="Witzo Logo"
						className="w-[70px] h-[70px] mx-auto object-contain mb-2"
					/>
					<DialogTitle className="md:text-[32px] text-[24px] text-center font-bold">
						<ShinyText
							text={step === "EMAIL" ? (isLogin ? "Login to Witzo" : "Sign up for Free") : "Verify Email"}
							className="font-bold"
							color="#fff"
							shineColor="#878787ff"
						/>
					</DialogTitle>
					<DialogDescription className="text-white/80 text-center mx-auto">
						{step === "EMAIL"
							? "No training. No scripts. Just one line of code and real conversations begin."
							: `Enter the verification code sent to ${email}`}
					</DialogDescription>
				</DialogHeader>

				{step === "EMAIL" ? (
					<form onSubmit={handleRequestCode}>
						<div className="grid gap-3 mx-auto">
							<div className="space-y-2 w-full md:w-[60%] mx-auto">
								<div className="relative">
									<Input
										id="email"
										type="email"
										placeholder="name@work-email.com"
										value={email}
										onChange={(e) => setEmail(e.target.value)}
										className="mt-1 mb-4 text-center border border-[#7D7D89] h-12 rounded-[4px] focus:shadow-[0px] text-white"
										disabled={isPending || isCSRFLoading}
									/>
								</div>
							</div>

							<DialogFooter>
								<Button
									type="submit"
									// disabled={isPending || isCSRFLoading || !csrfToken}
									className="w-[60%] mx-auto rounded-[4px] bg-[#FFFFFF] hover:bg-white text-base text-VariantBlack font-normal transition-all duration-200"
								>
									{isRequestingCode ? (
										<>
											<Loader2 className="mr-2 h-4 w-4 animate-spin" />
											Sending Code...
										</>
									) : isCSRFLoading ? (
										<>
											<Loader2 className="mr-2 h-4 w-4 animate-spin" />
											Loading...
										</>
									) : (
										<>Continue with Email</>
									)}
								</Button>
							</DialogFooter>

							<hr className="border-[#585858] my-5" />

							{/* Google Login Button */}
							<Button
								type="button"
								onClick={handleGoogleLogin}
								variant="outline"
								className="w-[60%] mx-auto py-3 !border-[1px] !border-[#7D7D89] bg-transparent rounded-[4px] text-white text-base font-normal transition-all duration-200"
							>
								<div className="google-icon flex justify-center items-center ">
									<svg className="mr-2 h-5 w-5 translate-x-1 scale-135" viewBox="0 0 24 24">
										<path
											fill="#4285F4"
											d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z"
										/>
										<path
											fill="#34A853"
											d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z"
										/>
										<path
											fill="#FBBC05"
											d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z"
										/>
										<path
											fill="#EA4335"
											d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z"
										/>
									</svg>
								</div>
								Continue with Google
							</Button>

							<p className="text-center text-white/80 text-sm mt-7">
								{isLogin ? (
									<>
										Don&rsquo;t have an account?{" "}
										<span className="text-[#FB9C87] font-bold cursor-pointer" onClick={toggleMode}>
											Sign Up
										</span>
									</>
								) : (
									<>
										Already have an account?{" "}
										<span className="text-[#FB9C87] font-bold cursor-pointer" onClick={toggleMode}>
											Login
										</span>
									</>
								)}
							</p>

							<div className="flex justify-center text-[13px] !text-white items-center mt-4">
								By signing up, you accept our &nbsp;
								<Link href="/terms-and-conditions" target="_blank" className="text-[#FB9C87]">
									Terms & Conditions
								</Link>
								&nbsp; and &nbsp;
								<Link href="/privacy-policy" target="_blank" className="text-[#FB9C87]">
									Privacy Policy.
								</Link>
							</div>
						</div>
					</form>
				) : (
					<form onSubmit={handleVerifyOtp}>
						<div className="grid gap-6 pb-2">
							<div className="space-y-2 w-full md:w-[60%] mx-auto">
								<label htmlFor="otp" className="text-sm font-medium text-[#fff]/80">
									Verification Code
								</label>
								<div className="mt-1 flex items-center gap-3">
									<InputOTP
										id="otp"
										value={otp}
										onChange={(value: string) => {
											const digitsOnly = value.replace(/\D/g, "");
											setOtp(digitsOnly);
										}}
										maxLength={6}
										disabled={isPending}
										autoFocus
										containerClassName="w-full"
									>
										<InputOTPGroup className="w-full justify-between gap-2">
											<InputOTPSlot
												index={0}
												className="h-12 w-12 rounded-[4px] border border-[#7D7D89] text-white shadow-none first:rounded-[4px] first:border-l last:rounded-[4px]"
											/>
											<InputOTPSlot
												index={1}
												className="h-12 w-12 rounded-[4px] border border-[#E1E1E1]/50 text-white shadow-none first:rounded-[4px] first:border-l last:rounded-[4px]"
											/>
											<InputOTPSlot
												index={2}
												className="h-12 w-12 rounded-[4px] border border-[#E1E1E1]/50 text-white shadow-none first:rounded-[4px] first:border-l last:rounded-[4px]"
											/>
											<InputOTPSlot
												index={3}
												className="h-12 w-12 rounded-[4px] border border-[#E1E1E1]/50 text-white shadow-none first:rounded-[4px] first:border-l last:rounded-[4px]"
											/>
											<InputOTPSlot
												index={4}
												className="h-12 w-12 rounded-[4px] border border-[#E1E1E1]/50 text-white shadow-none first:rounded-[4px] first:border-l last:rounded-[4px]"
											/>
											<InputOTPSlot
												index={5}
												className="h-12 w-12 rounded-[4px] border border-[#E1E1E1]/50 text-white shadow-none first:rounded-[4px] first:border-l last:rounded-[4px]"
											/>
										</InputOTPGroup>
									</InputOTP>
								</div>
								<div className="text-right">
									<Button
										type="button"
										variant="link"
										className="px-0 text-sm underline font-normal text-white/80"
										onClick={() => setStep("EMAIL")}
										disabled={isPending}
									>
										Change Email
									</Button>
								</div>
							</div>
						</div>
						<DialogFooter>
							<Button
								type="submit"
								disabled={isPending}
								variant="default"
								className="w-[60%] mx-auto rounded-[4px] bg-[#FFFFFF] hover:bg-white text-base text-VariantBlack font-normal transition-all duration-200"
							>
								{isVerifyingOtp ? (
									<>
										<Loader2 className="mr-2 h-4 w-4 animate-spin" />
										Verifying...
									</>
								) : (
									<>
										<Lock className="mr-2 h-4 w-4" />
										Verify & Login
									</>
								)}
							</Button>
						</DialogFooter>
					</form>
				)}
			</DialogContent>
		</Dialog>
	);
}
