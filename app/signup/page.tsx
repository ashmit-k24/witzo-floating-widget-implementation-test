"use client";

import ShinyText from "@/components/ShinyText";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { InputOTP, InputOTPGroup, InputOTPSlot } from "@/components/ui/input-otp";
import { useAuth } from "@/providers/AuthProvider";
import { getCurrentUser } from "@/providers/getCurrentUser";
import { useRegister } from "@/providers/register";
import { useVerifyOtp } from "@/providers/verifyOtp";
import { Eye, EyeOff, Loader2, Lock } from "lucide-react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useEffect, useState } from "react";
import { toast } from "sonner";

type Step = "FORM" | "OTP";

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

	// Redirect already-authenticated users away from signup
	useEffect(() => {
		if (!isAuthLoading && isAuthenticated) {
			router.replace("/dashboard");
		}
	}, [isAuthLoading, isAuthenticated, router]);

	if (!isAuthLoading && isAuthenticated) return null;

	const handleGoogleLogin = () => {
		window.location.href = "/api/auth/google";
	};

	const handleSubmit = async (e: React.FormEvent) => {
		e.preventDefault();

		if (!email || !password || !confirmPassword) {
			toast.error("Please fill in all fields");
			return;
		}

		const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
		if (!emailRegex.test(email)) {
			toast.error("Please enter a valid email address");
			return;
		}

		if (password.length < 8) {
			toast.error("Password must be at least 8 characters");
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
					toast.success("Verification code sent to your email!");
					setStep("OTP");
				},
				onError: (error: Error) => {
					toast.error(error.message || "Something went wrong. Please try again.");
				},
			},
		);
	};

	const handleVerifyOtp = (e: React.FormEvent) => {
		e.preventDefault();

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
						toast.success("Account created successfully!");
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

	return (
		<div className="min-h-screen bg-[#0d0d0d] flex items-center justify-center p-4">
			<div className="w-full mt-28 max-w-[35rem] mb-16 bg-[#161616] border border-[#585858] rounded-2xl p-8">
				{/* Logo */}
				<div className="flex flex-col items-center mb-6">
					<h1 className="text-[28px] font-bold text-center">
						<ShinyText
							text={step === "FORM" ? "Sign up for Free" : "Verify Your Email"}
							className="font-bold"
							color="#fff"
							shineColor="#878787ff"
						/>
					</h1>
					<p className="text-white/80 text-center text-sm mt-1">
						{step === "FORM"
							? "No training. No scripts. Just one line of code and real conversations begin."
							: `Enter the verification code sent to ${email}`}
					</p>
				</div>

				{step === "FORM" ? (
					<>
						{/* Signup Form */}
						<form onSubmit={handleSubmit} className="space-y-4">
							<div>
								<Input
									type="email"
									placeholder="name@work-email.com"
									value={email}
									onChange={(e) => setEmail(e.target.value)}
									className="w-full text-start border border-[#7D7D89] h-12 rounded-lg text-white bg-transparent"
									disabled={isRegistering}
								/>
							</div>

							<div className="relative">
								<Input
									type={showPassword ? "text" : "password"}
									placeholder="Password (min. 8 characters)"
									value={password}
									onChange={(e) => setPassword(e.target.value)}
									className="w-full text-start border border-[#7D7D89] h-12 rounded-lg text-white bg-transparent pr-10"
									disabled={isRegistering}
								/>
								<button
									type="button"
									onClick={() => setShowPassword((v) => !v)}
									className="absolute right-3 top-1/2 -translate-y-1/2 text-white/50 hover:text-white/80"
									tabIndex={-1}
								>
									{showPassword ? <EyeOff size={18} /> : <Eye size={18} />}
								</button>
							</div>

							<div className="relative">
								<Input
									type={showConfirmPassword ? "text" : "password"}
									placeholder="Confirm password"
									value={confirmPassword}
									onChange={(e) => setConfirmPassword(e.target.value)}
									className="w-full text-start border border-[#7D7D89] h-12 rounded-lg text-white bg-transparent pr-10"
									disabled={isRegistering}
								/>
								<button
									type="button"
									onClick={() => setShowConfirmPassword((v) => !v)}
									className="absolute right-3 top-1/2 -translate-y-1/2 text-white/50 hover:text-white/80"
									tabIndex={-1}
								>
									{showConfirmPassword ? <EyeOff size={18} /> : <Eye size={18} />}
								</button>
							</div>

							<Button
								type="submit"
								disabled={isRegistering}
								className="w-full h-12 rounded-lg bg-white hover:bg-white/90 text-base text-black font-normal transition-all duration-200"
							>
								{isRegistering ? (
									<>
										<Loader2 className="mr-2 h-4 w-4 animate-spin" />
										Creating account...
									</>
								) : (
									"Create Free Account"
								)}
							</Button>
						</form>

						<hr className="border-[#585858] my-6" />

						{/* Google */}
						<Button
							type="button"
							onClick={handleGoogleLogin}
							variant="outline"
							className="w-full h-12 border border-[#7D7D89] bg-transparent rounded-lg text-white text-base font-normal transition-all duration-200"
						>
							<svg className="mr-2 h-5 w-5" viewBox="0 0 24 24">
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

						{/* Toggle */}
						<p className="text-center text-white/80 text-sm mt-6">
							Already have an account?{" "}
							<Link href="/login" className="text-[#FB9C87] font-bold">
								Login
							</Link>
						</p>

						<p className="text-center text-[13px] text-white/60 mt-4">
							By signing up, you accept our{" "}
							<Link href="/terms-and-conditions" target="_blank" className="text-[#FB9C87]">
								Terms & Conditions
							</Link>{" "}
							and{" "}
							<Link href="/privacy-policy" target="_blank" className="text-[#FB9C87]">
								Privacy Policy
							</Link>
							.
						</p>
					</>
				) : (
					/* OTP Step */
					<form onSubmit={handleVerifyOtp} className="space-y-6">
						<div>
							<label className="text-sm font-medium text-white/80 block mb-3">Verification Code</label>
							<InputOTP
								value={otp}
								onChange={(value) => setOtp(value.replace(/\D/g, ""))}
								maxLength={6}
								disabled={isVerifyingOtp}
								autoFocus
								containerClassName="w-full"
							>
								<InputOTPGroup className="w-full justify-around gap-2">
									{[0, 1, 2, 3, 4, 5].map((i) => (
										<InputOTPSlot
											key={i}
											index={i}
											className="h-12 w-12 rounded-lg border border-[#7D7D89] text-white shadow-none first:rounded-lg first:border-l last:rounded-lg"
										/>
									))}
								</InputOTPGroup>
							</InputOTP>
							<div className="text-right mt-2">
								<button
									type="button"
									onClick={() => {
										setStep("FORM");
										setOtp("");
									}}
									className="text-sm text-white/60 hover:text-white/80 underline"
								>
									Change Email
								</button>
							</div>
						</div>

						<Button
							type="submit"
							disabled={isVerifyingOtp}
							className="w-full h-12 rounded-lg bg-white hover:bg-white/90 text-base text-black font-normal transition-all duration-200"
						>
							{isVerifyingOtp ? (
								<>
									<Loader2 className="mr-2 h-4 w-4 animate-spin" />
									Verifying...
								</>
							) : (
								<>
									<Lock className="mr-2 h-4 w-4" />
									Verify & Create Account
								</>
							)}
						</Button>
					</form>
				)}
			</div>
		</div>
	);
}
