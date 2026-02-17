"use client";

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
import { useAuth } from "@/providers/AuthProvider";
import { useCSRF } from "@/providers/CSRFProvider";
import { useCreateRequestCode } from "@/providers/requestCode";
import { useVerifyOtp } from "@/providers/verifyOtp";
import { Loader2, Lock, Mail } from "lucide-react";
import { useRouter } from "next/navigation";
import { useState } from "react";
import { toast } from "sonner";

interface AuthModalProps {
	isOpen: boolean;
	onClose: () => void;
}

type AuthStep = "EMAIL" | "OTP";

export default function AuthModal({ isOpen, onClose }: AuthModalProps) {
	const [step, setStep] = useState<AuthStep>("EMAIL");
	const [email, setEmail] = useState("");
	const [otp, setOtp] = useState("");
	const router = useRouter();
	// Hooks
	const { csrfToken, isLoading: isCSRFLoading } = useCSRF();
	const { login } = useAuth();
	const { mutate: requestCode, isPending: isRequestingCode } = useCreateRequestCode();
	const { mutate: verifyOtp, isPending: isVerifyingOtp } = useVerifyOtp();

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

		if (!csrfToken) {
			toast.error("Security token not available. Please refresh the page and try again.");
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

		verifyOtp(
			{ email, code: otp.trim() },
			{
				onSuccess: (data) => {
					if (data.success && data.user) {
						toast.success("Login successful!");
						// Pass expiresIn to login for automatic token refresh setup
						login(data.user, data.expiresIn);
						handleClose();
						router.push("/dashboard");
					} else {
						toast.error(data.message || "Invalid verification code");
					}
				},
				onError: (error) => {
					toast.error(error.message || "Failed to verify code");
				},
			},
		);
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
	};

	const isPending = isRequestingCode || isVerifyingOtp;

	return (
		<Dialog open={isOpen} onOpenChange={handleClose}>
			<DialogContent className="sm:max-w-[425px] bg-gradient-to-br from-white to-gray-50 border-2 border-gray-200">
				<DialogHeader>
					<DialogTitle className="text-2xl font-bold bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">
						{step === "EMAIL" ? "Welcome to Witzo" : "Verify Email"}
					</DialogTitle>
					<DialogDescription className="text-gray-600">
						{step === "EMAIL"
							? "Enter your email address to get started. We'll send you a verification code to continue."
							: `Enter the verification code sent to ${email}`}
					</DialogDescription>
				</DialogHeader>

				{step === "EMAIL" ? (
					<form onSubmit={handleRequestCode}>
						<div className="grid gap-6 py-4">
							{/* Google Login Button */}
							<Button
								type="button"
								onClick={handleGoogleLogin}
								variant="outline"
								className="w-full border-2 border-gray-300 hover:border-gray-400 hover:bg-gray-50 text-gray-700 font-medium transition-all duration-200"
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

							{/* Divider */}
							<div className="relative">
								<div className="absolute inset-0 flex items-center">
									<span className="w-full border-t border-gray-300" />
								</div>
								<div className="relative flex justify-center text-xs uppercase">
									<span className="bg-white px-2 text-gray-500">Or continue with email</span>
								</div>
							</div>

							<div className="space-y-2">
								<label htmlFor="email" className="text-sm font-medium text-gray-700">
									Email Address
								</label>
								<div className="relative">
									<Mail className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-gray-400" />
									<Input
										id="email"
										type="email"
										placeholder="you@example.com"
										value={email}
										onChange={(e) => setEmail(e.target.value)}
										className="pl-10 border-gray-300 focus:border-blue-500 focus:ring-blue-500"
										disabled={isPending || isCSRFLoading}
									/>
								</div>
							</div>
						</div>
						<DialogFooter>
							<Button
								type="submit"
								disabled={isPending || isCSRFLoading || !csrfToken}
								className="w-full bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-700 hover:to-purple-700 text-white font-medium transition-all duration-200 transform hover:scale-[1.02]"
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
									<>
										<Mail className="mr-2 h-4 w-4" />
										Request Verification Code
									</>
								)}
							</Button>
						</DialogFooter>
					</form>
				) : (
					<form onSubmit={handleVerifyOtp}>
						<div className="grid gap-6 py-4">
							<div className="space-y-2">
								<label htmlFor="otp" className="text-sm font-medium text-gray-700">
									Verification Code
								</label>
								<div className="relative">
									<Lock className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-gray-400" />
									<Input
										id="otp"
										type="text"
										placeholder="Enter 6-digit code"
										value={otp}
										onChange={(e) => setOtp(e.target.value)}
										className="pl-10 border-gray-300 focus:border-blue-500 focus:ring-blue-500 tracking-widest"
										disabled={isPending}
										autoFocus
										maxLength={6}
									/>
								</div>
								<div className="text-right">
									<Button
										type="button"
										variant="link"
										className="px-0 text-xs text-blue-600 hover:text-blue-800"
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
								className="w-full bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-700 hover:to-purple-700 text-white font-medium transition-all duration-200 transform hover:scale-[1.02]"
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
