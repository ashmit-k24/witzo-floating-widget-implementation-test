"use client";

import AuthSplitShell from "@/components/Organisms/Auth/AuthSplitShell";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { FloatingLabelInput } from "@/components/ui/floating-label-input";
import { useAuth } from "@/providers/AuthProvider";
import { getCurrentUser } from "@/providers/getCurrentUser";
import { useLoginPassword } from "@/providers/loginPassword";
import { getExistingPasswordValidationError, LOGIN_PASSWORD_HELPER_TEXT } from "@/validations/password.validation";
import { Eye, EyeOff, Loader2 } from "lucide-react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useEffect, useState } from "react";
import { toast } from "sonner";
import axios from "axios";

export default function LoginPage() {
	const [email, setEmail] = useState("");
	const [password, setPassword] = useState("");
	const [showPassword, setShowPassword] = useState(false);
	const router = useRouter();
	const { login, isAuthenticated, isLoading: isAuthLoading } = useAuth();
	const { mutate: loginWithPassword, isPending } = useLoginPassword();
	const [emailError, setEmailError] = useState("");
	const [passwordError, setPasswordError] = useState("");

	const [isMounted, setIsMounted] = useState(false);

	useEffect(() => {
		setIsMounted(true);
	}, []);

	useEffect(() => {
		if (isMounted && !isAuthLoading && isAuthenticated) {
			router.replace("/dashboard");
		}
	}, [isMounted, isAuthLoading, isAuthenticated, router]);

	// Let the useEffect handle the redirect. Returning null abruptly here can cause
	// "removeChild" errors if browser extensions have modified the DOM.

	const handleGoogleLogin = () => {
		window.location.href = "/api/auth/google";
	};

	const handleSubmit = async (event: React.FormEvent) => {
		event.preventDefault();

		let hasError = false;

		if (!email) {
			setEmailError("Enter your work email");
			hasError = true;
		} else {
			const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
			if (!emailRegex.test(email)) {
				setEmailError("Enter a valid email address");
				hasError = true;
			}
		}

		if (!password) {
			setPasswordError("Enter your password");
			hasError = true;
		} else {
			const passwordErr = getExistingPasswordValidationError(password);
			if (passwordErr) {
				setPasswordError(passwordErr);
				hasError = true;
			}
		}

		if (hasError) return;

		loginWithPassword(
			{ email, password },
			{
				onSuccess: async (data) => {
					if (!data?.success) {
						toast.error("Incorrect email or password. Please try again.");
						return;
					}

					try {
						const currentUser = await getCurrentUser();
						if (!currentUser) {
							toast.error("Unable to load user profile after login");
							return;
						}

						toast.success("Login successful");
						login(currentUser, data.expiresIn ?? 900);
						router.push("/dashboard");
					} catch {
						toast.error("Unable to load user profile after login");
					}
				},
				onError: (error: Error) => {
					if (
						axios.isAxiosError<{
							message?: string;
							verificationRequired?: boolean;
						}>(error) &&
						error.response?.data?.verificationRequired
					) {
						toast.success(error.response.data.message || "Verification code resent. Please complete signup first.");
						router.push(`/signup?email=${encodeURIComponent(email)}&otp=1`);
						return;
					}
					toast.error(error.message || "Incorrect email or password. Please try again.");
				},
			},
		);
	};

	return (
		<AuthSplitShell
			key="login-page-shell"
			sideEyebrow="Welcome back"
			sideTitle="Log in to manage the AI agent your visitors already trust."
			sideDescription="Access your Witzo workspace to tune system behavior, review leads, retrain website knowledge, and keep the customer experience sharp."
			cardTitle={<span>Welcome back to Witzo</span>}
		>
			<div className="max-w-sm mx-auto w-full pt-5">
				<form onSubmit={handleSubmit} className="space-y-2">
					<div>
						<FloatingLabelInput
							id="login-email"
							type="email"
							label="Work email"
							value={email}
							onChange={(event) => {
								setEmail(event.target.value);
								if (emailError) setEmailError("");
							}}
							className="h-[50px]! font-light! rounded-[8px]! border-[#E2E4E9]! bg-white! px-4! pt-4! text-sm! text-gray-900! shadow-[0px] focus-visible:ring-[0.3px]! focus-visible:ring-[#000000bf]! transition-all"
							disabled={isPending}
						/>
						{emailError && <p className="mt-1.5 ml-1 text-xs text-red-500 font-medium">{emailError}</p>}
					</div>

					<div className="space-y-1">
						<div className="relative">
							<FloatingLabelInput
								id="login-password"
								type={showPassword ? "text" : "password"}
								label="Password"
								value={password}
								onChange={(event) => {
									setPassword(event.target.value);
									if (passwordError) setPasswordError("");
								}}
								className="h-[50px]! font-light! rounded-[8px]!  border-[#E2E4E9]! bg-white! px-4! pt-4! text-sm! text-gray-900! shadow-[0px] focus-visible:ring-[0.3px]! focus-visible:ring-[#0000004D]! transition-all pr-12!"
								disabled={isPending}
							/>
							<button
								type="button"
								onClick={() => setShowPassword((value) => !value)}
								className="absolute right-4 top-1/2 -translate-y-1/2 text-[#9fa4af] transition hover:text-gray-700 pt-1"
								tabIndex={-1}
							>
								{showPassword ? <EyeOff size={20} strokeWidth={1.5} /> : <Eye size={20} strokeWidth={1.5} />}
							</button>
						</div>
						{passwordError && <p className="mt-1.5 ml-1 text-xs text-red-500 font-medium">{passwordError}</p>}
						<div className="flex justify-end items-start pt-1">
							<Link href="/forgot-password" className="text-[12px] font-semibold text-[#AE23B0]">
								Forgot password?
							</Link>
						</div>
					</div>

					<Button
						type="submit"
						variant="default"
						disabled={isPending || !email || !password}
						className="h-[50px] w-full rounded-full border-0 text-white font-medium text-base mt-4! disabled:opacity-50 disabled:cursor-not-allowed"
					>
						{isPending ? (
							<>
								<Loader2 className="h-5 w-5 animate-spin mr-2" />
								Continuing...
							</>
						) : (
							"Continue"
						)}
					</Button>
				</form>

				<div className="my-2">
					<p className="text-center text-sm text-[#9fa4af] font-medium">or</p>
				</div>

				<Button
					type="button"
					onClick={handleGoogleLogin}
					variant="outline"
					className="h-[50px] w-full rounded-full border-[1.5px] border-[#E2E4E9] bg-white text-gray-800 hover:shadow-none! hover:border! hover:bg-gray-50! hover:border-gray-200 focus-visible:ring-1! focus-visible:ring-gray-200! transition-all hover:text-black! font-semibold! text-sm! shadow-none! flex items-center justify-center gap-2!"
				>
					<svg className="h-5 w-5" viewBox="0 0 24 24" aria-hidden="true">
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
					Login with Google
				</Button>

				<div className="mt-6 space-y-4">
					<p className="text-center text-[12px] font-medium text-[#B3B3B3] max-w-[280px] mx-auto">
						By signing in, you agree to our{" "}
						<Link href={"/terms-and-conditions"} className="text-blue-500">
							Terms & Conditions
						</Link>{" "}
						and{" "}
						<Link href={"/privacy-policy"} className="text-blue-500">
							Privacy Policy
						</Link>
					</p>

					<p className="text-center text-[13px] text-black/60 font-medium">
						Don&apos;t have an account? &nbsp;
						<Link href="/signup" className="font-bold text-[#1F1F1F] hover:text-gray-700">
							Create one
						</Link>
					</p>
				</div>
			</div>
		</AuthSplitShell>
	);
}
