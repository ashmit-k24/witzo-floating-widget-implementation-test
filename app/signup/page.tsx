"use client";

import AuthSplitShell from "@/components/Organisms/Auth/AuthSplitShell";
import { Button } from "@/components/ui/button";
import { FloatingLabelInput } from "@/components/ui/floating-label-input";
import { InputOTP, InputOTPGroup, InputOTPSlot } from "@/components/ui/input-otp";
import { useAuth } from "@/providers/AuthProvider";
import { getCurrentUser } from "@/providers/getCurrentUser";
import { useRegister } from "@/providers/register";
import { useVerifyOtp } from "@/providers/verifyOtp";
import { getStrongPasswordValidationError } from "@/validations/password.validation";
import { Eye, EyeOff, Loader2, ShieldCheck } from "lucide-react";
import Link from "next/link";
import { useRouter, useSearchParams } from "next/navigation";
import { useEffect, useMemo, useState } from "react";
import { toast } from "sonner";
import * as yup from "yup";

type Step = "FORM" | "OTP";

const INPUT_CLASSNAME =
	"h-[50px]! font-light! rounded-[8px]! border-[#E2E4E9]! bg-white! px-4! pt-4! text-sm! text-gray-900! shadow-none! focus-visible:ring-[0.3px]! focus-visible:ring-[#000000bf]! transition-all";
const SPECIAL_CHARACTER_REGEX = /[^A-Za-z0-9]/;
const PASSWORD_VALIDATION_MESSAGE =
	"Password must include 8+ characters, uppercase, lowercase, and a special character.";
const signupValidationSchema = yup.object({
	email: yup.string().required("Please fill in all fields").email("Please enter a valid email address"),
	password: yup
		.string()
		.required("Please fill in all fields")
		.min(8, PASSWORD_VALIDATION_MESSAGE)
		.matches(/[A-Z]/, PASSWORD_VALIDATION_MESSAGE)
		.matches(/[a-z]/, PASSWORD_VALIDATION_MESSAGE)
		.matches(SPECIAL_CHARACTER_REGEX, PASSWORD_VALIDATION_MESSAGE),
	confirmPassword: yup
		.string()
		.required("Please fill in all fields")
		.oneOf([yup.ref("password")], "Passwords do not match"),
});

export default function SignupPage() {
	const [step, setStep] = useState<Step>("FORM");
	const isOtpStep = step === "OTP";
	const [email, setEmail] = useState("");
	const [password, setPassword] = useState("");
	const [confirmPassword, setConfirmPassword] = useState("");
	const [otp, setOtp] = useState("");
	const [showPassword, setShowPassword] = useState(false);
	const [showConfirmPassword, setShowConfirmPassword] = useState(false);
	const router = useRouter();
	const searchParams = useSearchParams();
	const { login, isAuthenticated, isLoading: isAuthLoading } = useAuth();
	const { mutate: register, isPending: isRegistering } = useRegister();
	const { mutate: verifyOtp, isPending: isVerifyingOtp } = useVerifyOtp();
	const hasMinLength = password.length >= 8;
	const hasUppercase = /[A-Z]/.test(password);
	const hasLowercase = /[a-z]/.test(password);
	const hasSpecialCharacter = SPECIAL_CHARACTER_REGEX.test(password);
	const passwordStrengthScore = [hasMinLength, hasUppercase, hasLowercase, hasSpecialCharacter].filter(Boolean).length;
	const strengthFillColor =
		passwordStrengthScore <= 0
			? "bg-white/15"
			: passwordStrengthScore === 1
				? "bg-red-500/80"
				: passwordStrengthScore === 2
					? "bg-orange-500/80"
					: passwordStrengthScore === 3
						? "bg-yellow-400/80"
						: "bg-green-500/80";

	const [isMounted, setIsMounted] = useState(false);

	useEffect(() => {
		setIsMounted(true);
	}, []);

	useEffect(() => {
		if (isMounted && !isAuthLoading && isAuthenticated) {
			router.replace("/dashboard");
		}
	}, [isMounted, isAuthLoading, isAuthenticated, router]);

	useEffect(() => {
		const resumeEmail = (searchParams.get("email") || "").trim();
		const shouldShowOtp = searchParams.get("otp") === "1";

		if (!resumeEmail) {
			return;
		}

		setEmail(resumeEmail);
		if (shouldShowOtp) {
			setStep("OTP");
		}
	}, [searchParams]);

	// Prevent hydration mismatch: only return null after component has mounted on the client
	// and we are certain about the auth state.
	// Let the useEffect handle the redirect. Returning null abruptly here can cause
	// "removeChild" errors if browser extensions have modified the DOM.

	// Stabilize the card title to avoid hydration issues between string and fragment
	const stableCardTitle = useMemo(() => {
		if (isOtpStep) {
			return (
				<span>
					Enter your <br /> verification code
				</span>
			);
		}
		return <span>Create your account</span>;
	}, [isOtpStep]);

	const handleGoogleLogin = () => {
		window.location.href = "/api/auth/google";
	};

	const handleSubmit = async (event: React.FormEvent) => {
		event.preventDefault();

		if (!email || !password || !confirmPassword) {
			toast.error("Please fill in all fields");
			return;
		}

		const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
		if (!emailRegex.test(email)) {
			toast.error("Please enter a valid email address");
			return;
		}

		const passwordError = getStrongPasswordValidationError(password);
		if (passwordError) {
			toast.error(passwordError);
			return;
		}

		if (password !== confirmPassword) {
			toast.error("Passwords do not match");
			return;
		}

		register(
			{ email, password },
			{
				onSuccess: (data) => {
					if (!data?.success) {
						toast.error(data?.message || "Failed to create account");
						return;
					}
					toast.success(data?.message || "Verification code sent to your email");
					setStep("OTP");
				},
				onError: (error: Error) => {
					toast.error(error.message || "Something went wrong. Please try again.");
				},
			},
		);
	};

	const handleVerifyOtp = (event: React.FormEvent) => {
		event.preventDefault();

		if (!/^\d{6}$/.test(otp.trim())) {
			toast.error("Please enter a valid 6-digit verification code");
			return;
		}

		verifyOtp(
			{ email, code: otp.trim() },
			{
				onSuccess: async (data) => {
					if (!data?.success) {
						toast.error(data?.message || "Invalid verification code");
						return;
					}

					try {
						const currentUser = await getCurrentUser();
						if (!currentUser) {
							toast.error("Unable to load user profile");
							return;
						}

						toast.success("Account created successfully");
						login(currentUser, data.expiresIn);
						router.push("/dashboard");
					} catch {
						toast.error("Unable to load user profile");
					}
				},
				onError: (error: Error) => {
					toast.error(error.message || "Invalid verification code");
				},
			},
		);
	};

	// Moved up

	return (
		<AuthSplitShell
			key="signup-page-shell"
			sideEyebrow={isOtpStep ? "Final step" : "Create your workspace"}
			sideTitle={
				isOtpStep
					? "Verify your email and step into the dashboard."
					: "Build an AI agent experience that looks ready from day one."
			}
			sideDescription={
				isOtpStep
					? "We sent a verification code to your inbox. Confirm the code to unlock your workspace, start training on your website content, and move into launch without friction."
					: "Create your Witzo account to train on your website, capture leads, and launch a polished AI assistant that feels like part of your brand."
			}
			cardTitle={stableCardTitle}
			cardDescription={
				isOtpStep ? (
					<span>
						Use the 6-digit code sent to <span className="font-semibold">{email}</span>. Once verified, your account
						will be ready immediately.
					</span>
				) : undefined
			}
		>
			{isOtpStep ? (
				<form onSubmit={handleVerifyOtp} className="space-y-4">
					<div className="space-y-2">
						<label className="text-sm font-medium text-black">Verification code</label>
						<InputOTP
							value={otp}
							onChange={(value) => setOtp(value.replace(/\D/g, ""))}
							maxLength={6}
							disabled={isVerifyingOtp}
							autoFocus
							containerClassName="w-full mt-3"
						>
							<InputOTPGroup className="w-full justify-between gap-2">
								{[0, 1, 2, 3, 4, 5].map((index) => (
									<InputOTPSlot
										key={index}
										index={index}
										className="h-[50px]! w-10! rounded-[8px] border! border-[#E2E4E9]! bg-white! text-sm! text-gray-900! shadow-none! first:rounded-[8px]! first:border-l last:rounded-[8px]! data-[active=true]:border-[#b975ff]! data-[active=true]:ring-2! data-[active=true]:ring-[#a43a7f]/20! sm:w-12!"
									/>
								))}
							</InputOTPGroup>
						</InputOTP>
						<p className="text-[12px] text-[#353535]">
							<span>Didn&apos;t get it?</span> <br /> <span>Check spam or go back and update your email address.</span>
						</p>
					</div>

					<div className="flex flex-col gap-2 sm:flex-row">
						<Button
							type="button"
							variant="outline"
							className="h-[50px]  rounded-full border-[1.5px] border-[#E2E4E9] bg-white text-gray-800 hover:bg-black hover:text-white"
							onClick={() => {
								setStep("FORM");
								setOtp("");
							}}
						>
							Change email
						</Button>
						<Button
							type="submit"
							disabled={isVerifyingOtp}
							className="h-[50px] flex-1 rounded-full border-0 bg-linear-to-r from-[#C32B9B] to-[#E3416F] text-white font-medium"
						>
							{isVerifyingOtp ? (
								<>
									<Loader2 className="h-3 w-3 animate-spin" />
									Verifying...
								</>
							) : (
								<>
									<ShieldCheck className="h-3 w-3" />
									Verify and continue
								</>
							)}
						</Button>
					</div>

					<p className="text-center text-[12px] text-black/60">
						<span>By continuing, you confirm ownership of</span>{" "}
						<span className="text-black font-semibold">{email}</span>.
					</p>
				</form>
			) : (
				<>
					<form onSubmit={handleSubmit} className="space-y-2 pt-3">
						<div className="space-y-1">
							<FloatingLabelInput
								id="signup-email"
								type="email"
								label="Work email"
								value={email}
								onChange={(event) => setEmail(event.target.value)}
								className={INPUT_CLASSNAME}
								disabled={isRegistering}
							/>
						</div>

						<div className="space-y-1">
							<div className="relative">
								<FloatingLabelInput
									id="signup-password"
									type={showPassword ? "text" : "password"}
									label="Password"
									value={password}
									onChange={(event) => setPassword(event.target.value)}
									className={`${INPUT_CLASSNAME} pr-12!`}
									disabled={isRegistering}
								/>
								<button
									type="button"
									onClick={() => setShowPassword((value) => !value)}
									className="absolute right-4 top-1/2 -translate-y-1/2 text-gray-400 transition hover:text-gray-600 pt-1"
									tabIndex={-1}
								>
									{showPassword ? (
										<EyeOff size={17} className="text-[#0000004d]" />
									) : (
										<Eye size={17} className="text-[#0000004d]" />
									)}
								</button>
							</div>
							{password.length > 0 ? (
								<div className="space-y-2 pt-1.5">
									<div className="space-y-1">
										<div className="flex items-center justify-between">
											<p className="text-[11px] text-black mb-0!">Password strength</p>
											<p className="text-[11px] text-[#AE23B0] mb-0!">{passwordStrengthScore}/4</p>
										</div>
										<div className="grid grid-cols-4 gap-1.5">
											{[0, 1, 2, 3].map((index) => (
												<div
													key={index}
													className={`h-1.5 rounded-full transition-colors ${
														index < passwordStrengthScore ? strengthFillColor : "bg-white/15"
													}`}
												/>
											))}
										</div>
									</div>
									<p className="mb-0! text-[11px] text-black/80">
										Use uppercase, lowercase, special character, and at least 8 characters.
									</p>
								</div>
							) : null}
						</div>

						<div className="space-y-1">
							<div className="relative">
								<FloatingLabelInput
									id="signup-confirm-password"
									type={showConfirmPassword ? "text" : "password"}
									label="Confirm password"
									value={confirmPassword}
									onChange={(event) => setConfirmPassword(event.target.value)}
									className={`${INPUT_CLASSNAME} pr-12!`}
									disabled={isRegistering}
								/>
								<button
									type="button"
									onClick={() => setShowConfirmPassword((value) => !value)}
									className="absolute right-4 top-1/2 -translate-y-1/2 text-gray-400 transition hover:text-gray-600 pt-1"
									tabIndex={-1}
								>
									{showConfirmPassword ? (
										<EyeOff size={17} className="text-[#0000004d]" />
									) : (
										<Eye size={17} className="text-[#0000004d]" />
									)}
								</button>
							</div>
						</div>

						<Button
							type="submit"
							variant="default"
							disabled={isRegistering}
							className="h-[50px] w-full rounded-full border-0 text-white font-medium text-base mt-2!"
						>
							{isRegistering ? (
								<>
									<Loader2 className="h-4 w-4 animate-spin" />
									Creating account...
								</>
							) : (
								"Register"
							)}
						</Button>
					</form>

					<div className="my-4 flex items-center gap-3">
						<div className="h-px flex-1 bg-gray-100" />
						<span className="text-[10px] uppercase tracking-[0.2em] text-gray-400">or</span>
						<div className="h-px flex-1 bg-gray-100" />
					</div>

					<Button
						type="button"
						onClick={handleGoogleLogin}
						variant="outline"
						className="h-[50px] w-full rounded-full border-[1.5px] border-[#E2E4E9] bg-white text-gray-800 hover:shadow-none! hover:border! hover:bg-gray-50! hover:border-gray-200 focus-visible:ring-1! focus-visible:ring-gray-200! transition-all hover:text-black! font-semibold! text-sm! shadow-none! flex items-center justify-center gap-2!"
					>
						<svg className="h-4 w-4" viewBox="0 0 24 24" aria-hidden="true">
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
						Continue with Google
					</Button>

					<div className="mt-6 space-y-4">
						<p className="text-center text-sm text-gray-500">
							Already have an account?{" "}
							<Link href="/login" className="font-bold text-black hover:text-black">
								Log in
							</Link>
						</p>

						<p className="text-center text-[11px] leading-5 text-gray-400 max-w-[280px] mx-auto">
							By signing up, you agree to our{" "}
							<Link href="/terms-and-conditions" target="_blank" className="text-blue-500 font-semibold">
								Terms & Conditions <br />
							</Link>{" "}
							and{" "}
							<Link href="/privacy-policy" target="_blank" className="text-blue-500 font-semibold">
								Privacy Policy
							</Link>
							.
						</p>
					</div>
				</>
			)}
		</AuthSplitShell>
	);
}
