"use client";

import AuthSplitShell from "@/components/Organisms/Auth/AuthSplitShell";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { InputOTP, InputOTPGroup, InputOTPSlot } from "@/components/ui/input-otp";
import { useAuth } from "@/providers/AuthProvider";
import { getCurrentUser } from "@/providers/getCurrentUser";
import { useRegister } from "@/providers/register";
import { useVerifyOtp } from "@/providers/verifyOtp";
import { getStrongPasswordValidationError } from "@/validations/password.validation";
import { Eye, EyeOff, Loader2, ShieldCheck } from "lucide-react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useEffect, useState } from "react";
import { toast } from "sonner";
import * as yup from "yup";

type Step = "FORM" | "OTP";

const INPUT_CLASSNAME =
	"!h-11 !rounded-[14px] !border-white/12 !bg-white/[0.03] !px-4 !text-sm !text-white !shadow-none placeholder:!text-white/32 focus-visible:!border-[#b975ff] focus-visible:!ring-2 focus-visible:!ring-[#a43a7f]/20";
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
	const [email, setEmail] = useState("");
	const [password, setPassword] = useState("");
	const [confirmPassword, setConfirmPassword] = useState("");
	const [otp, setOtp] = useState("");
	const [showPassword, setShowPassword] = useState(false);
	const [showConfirmPassword, setShowConfirmPassword] = useState(false);
	const router = useRouter();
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

	useEffect(() => {
		if (!isAuthLoading && isAuthenticated) {
			router.replace("/dashboard");
		}
	}, [isAuthLoading, isAuthenticated, router]);

	if (!isAuthLoading && isAuthenticated) return null;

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
					toast.success("Verification code sent to your email");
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

	const isOtpStep = step === "OTP";

	return (
		<AuthSplitShell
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
			cardTitle={isOtpStep ? "Enter your verification code" : "Create your account"}
			cardDescription={
				isOtpStep
					? `Use the 6-digit code sent to ${email}. Once verified, your account will be ready immediately.`
					: undefined
			}
			stats={
				isOtpStep
					? [
							{ value: "6-digit", label: "secure verification" },
							{ value: "1 step", label: "left to finish" },
							{ value: "Instant", label: "dashboard access" },
						]
					: [
							{ value: "24/7", label: "visitor coverage" },
							{ value: "Minutes", label: "to first launch" },
							{ value: "1 line", label: "to embed on site" },
						]
			}
		>
			{isOtpStep ? (
				<form onSubmit={handleVerifyOtp} className="space-y-4">
					<div className="space-y-2">
						<label className="text-[13px] font-medium text-white/84">Verification code</label>
						<InputOTP
							value={otp}
							onChange={(value) => setOtp(value.replace(/\D/g, ""))}
							maxLength={6}
							disabled={isVerifyingOtp}
							autoFocus
							containerClassName="w-full"
						>
							<InputOTPGroup className="w-full justify-between gap-2">
								{[0, 1, 2, 3, 4, 5].map((index) => (
									<InputOTPSlot
										key={index}
										index={index}
										className="h-11! w-10! rounded-[12px] border! border-white/12! bg-white/3! text-sm! text-white! shadow-none! first:!rounded-[12px] first:!border-l last:!rounded-[12px] data-[active=true]:!border-[#b975ff] data-[active=true]:!ring-2 data-[active=true]:!ring-[#a43a7f]/20 sm:!w-12"
									/>
								))}
							</InputOTPGroup>
						</InputOTP>
						<p className="text-[11px] leading-5 text-white/46">
							Didn&apos;t get it? Check spam or go back and update your email address.
						</p>
					</div>

					<div className="flex flex-col gap-2.5 sm:flex-row">
						<Button
							type="button"
							variant="outline"
							className="h-11 flex-1 rounded-[14px] !border-white/12 !bg-white/[0.03] !text-white hover:!bg-white/[0.06]"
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
							className="h-11 flex-1 rounded-[14px] !border-white !bg-white !text-black hover:!bg-white/92"
						>
							{isVerifyingOtp ? (
								<>
									<Loader2 className="h-4 w-4 animate-spin" />
									Verifying...
								</>
							) : (
								<>
									<ShieldCheck className="h-4 w-4" />
									Verify and continue
								</>
							)}
						</Button>
					</div>

					<p className="text-center text-[11px] leading-5 text-white/44">
						By continuing, you confirm ownership of <span className="text-white/76">{email}</span>.
					</p>
				</form>
			) : (
				<>
					<form onSubmit={handleSubmit} className="space-y-3">
						<div className="space-y-1.5">
							<label htmlFor="signup-email" className="text-[13px] font-medium text-white/84">
								Work email
							</label>
							<Input
								id="signup-email"
								type="email"
								placeholder="name@company.com"
								value={email}
								onChange={(event) => setEmail(event.target.value)}
								className={INPUT_CLASSNAME}
								disabled={isRegistering}
							/>
						</div>

						<div className="space-y-1.5">
							<label htmlFor="signup-password" className="text-[13px] font-medium text-white/84">
								Password <span className="text-[11px] font-normal text-white/36">strong password required</span>
							</label>
							<div className="relative">
								<Input
									id="signup-password"
									type={showPassword ? "text" : "password"}
									placeholder="At least 8 characters"
									value={password}
									onChange={(event) => setPassword(event.target.value)}
									className={`${INPUT_CLASSNAME} pr-12!`}
									disabled={isRegistering}
								/>
								<button
									type="button"
									onClick={() => setShowPassword((value) => !value)}
									className="absolute right-4 top-1/2 -translate-y-1/2 text-white/40 transition hover:text-white/80"
									tabIndex={-1}
								>
									{showPassword ? <EyeOff size={17} /> : <Eye size={17} />}
								</button>
							</div>
							{password.length > 0 ? (
								<div className="space-y-2 pt-1.5">
									<div className="space-y-1">
										<div className="flex items-center justify-between">
											<p className="text-[11px] text-purple-400/70 mb-0!">Password strength</p>
											<p className="text-[11px] text-purple-400 mb-0!">{passwordStrengthScore}/4</p>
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
									<p className="mb-0! text-[11px] text-white/50">
										Use uppercase, lowercase, special character, and at least 8 characters.
									</p>
								</div>
							) : null}
						</div>

						<div className="space-y-1.5">
							<label htmlFor="signup-confirm-password" className="text-[13px] font-medium text-white/84">
								Confirm password
							</label>
							<div className="relative">
								<Input
									id="signup-confirm-password"
									type={showConfirmPassword ? "text" : "password"}
									placeholder="Re-enter your password"
									value={confirmPassword}
									onChange={(event) => setConfirmPassword(event.target.value)}
									className={`${INPUT_CLASSNAME} pr-12!`}
									disabled={isRegistering}
								/>
								<button
									type="button"
									onClick={() => setShowConfirmPassword((value) => !value)}
									className="absolute right-4 top-1/2 -translate-y-1/2 text-white/40 transition hover:text-white/80"
									tabIndex={-1}
								>
									{showConfirmPassword ? <EyeOff size={17} /> : <Eye size={17} />}
								</button>
							</div>
						</div>

						<Button
							type="submit"
							disabled={isRegistering}
							className="h-11 w-full rounded-[14px] !border-white !bg-white !text-black hover:!bg-white/92"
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

					<div className="my-3 flex items-center gap-3">
						<div className="h-px flex-1 bg-white/10" />
						<span className="text-[10px] uppercase tracking-[0.2em] text-white/36">or</span>
						<div className="h-px flex-1 bg-white/10" />
					</div>

					<Button
						type="button"
						onClick={handleGoogleLogin}
						variant="outline"
						className="h-11 w-full rounded-[14px] !border-white/12 !bg-white/[0.03] !text-white hover:!bg-white/[0.06]"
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

					<div className="mt-3.5 space-y-2">
						<p className="text-center text-sm text-white/56">
							Already have an account?{" "}
							<Link href="/login" className="font-semibold text-white hover:text-[#d8c0ff]">
								Log in
							</Link>
						</p>

						<p className="text-center text-[10px] leading-5 text-white/40">
							By signing up, you agree to our{" "}
							<Link href="/terms-and-conditions" target="_blank" className="text-white/72 hover:text-white">
								Terms & Conditions
							</Link>{" "}
							and{" "}
							<Link href="/privacy-policy" target="_blank" className="text-white/72 hover:text-white">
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
