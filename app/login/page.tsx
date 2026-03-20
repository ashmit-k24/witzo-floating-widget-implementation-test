"use client";

import AuthSplitShell from "@/components/Organisms/Auth/AuthSplitShell";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { useAuth } from "@/providers/AuthProvider";
import { getCurrentUser } from "@/providers/getCurrentUser";
import { useLoginPassword } from "@/providers/loginPassword";
import { getExistingPasswordValidationError, LOGIN_PASSWORD_HELPER_TEXT } from "@/validations/password.validation";
import { Eye, EyeOff, Loader2, Lock } from "lucide-react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useEffect, useState } from "react";
import { toast } from "sonner";

const INPUT_CLASSNAME =
	"!h-12 !rounded-[16px] !border-white/12 !bg-white/[0.03] !px-4 !text-sm !text-white !shadow-none placeholder:!text-white/32 focus-visible:!border-[#b975ff] focus-visible:!ring-2 focus-visible:!ring-[#a43a7f]/20";

export default function LoginPage() {
	const [email, setEmail] = useState("");
	const [password, setPassword] = useState("");
	const [showPassword, setShowPassword] = useState(false);
	const router = useRouter();
	const { login, isAuthenticated, isLoading: isAuthLoading } = useAuth();
	const { mutate: loginWithPassword, isPending } = useLoginPassword();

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

		if (!email || !password) {
			toast.error("Please enter your email and password");
			return;
		}

		const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
		if (!emailRegex.test(email)) {
			toast.error("Please enter a valid email address");
			return;
		}

		const passwordError = getExistingPasswordValidationError(password);
		if (passwordError) {
			toast.error(passwordError);
			return;
		}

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
					toast.error(error.message || "Incorrect email or password. Please try again.");
				},
			},
		);
	};

	return (
		<AuthSplitShell
			sideEyebrow="Welcome back"
			sideTitle="Log in to manage the AI agent your visitors already trust."
			sideDescription="Access your Witzo workspace to tune system behavior, review leads, retrain website knowledge, and keep the customer experience sharp."
			cardTitle="Welcome back to Witzo"
			stats={[
				{ value: "Live", label: "chatbot visibility" },
				{ value: "Fast", label: "workspace access" },
				{ value: "Secure", label: "session handling" },
			]}
		>
			<form onSubmit={handleSubmit} className="space-y-4">
				<div className="space-y-2">
					<label htmlFor="login-email" className="text-[13px] font-medium text-white/84">
						Work email
					</label>
					<Input
						id="login-email"
						type="email"
						placeholder="name@company.com"
						value={email}
						onChange={(event) => setEmail(event.target.value)}
						className={INPUT_CLASSNAME}
						disabled={isPending}
					/>
				</div>

				<div className="space-y-2">
					<div className="flex items-center justify-between">
						<label htmlFor="login-password" className="text-[13px] font-medium text-white/84">
							Password
						</label>
						<Link href="/forgot-password" className="text-[11px] font-medium text-white/58 hover:text-white">
							Forgot password?
						</Link>
					</div>
					<div className="relative">
						<Input
							id="login-password"
							type={showPassword ? "text" : "password"}
							placeholder="Enter your password"
							value={password}
							onChange={(event) => setPassword(event.target.value)}
							className={`${INPUT_CLASSNAME} !pr-12`}
							disabled={isPending}
						/>
						<button
							type="button"
							onClick={() => setShowPassword((value) => !value)}
							className="absolute right-4 top-1/2 -translate-y-1/2 text-white/40 transition hover:text-white/80"
							tabIndex={-1}
						>
							{showPassword ? <EyeOff size={18} /> : <Eye size={18} />}
						</button>
					</div>
					<p className="text-[11px] leading-5 text-white/38">{LOGIN_PASSWORD_HELPER_TEXT}</p>
				</div>

				<Button
					type="submit"
					disabled={isPending}
					className="h-12 w-full rounded-[16px] !border-white !bg-white !text-black hover:!bg-white/92"
				>
					{isPending ? (
						<>
							<Loader2 className="h-4 w-4 animate-spin" />
							Logging in...
						</>
					) : (
						<>
							<Lock className="h-4 w-4" />
							Log in to dashboard
						</>
					)}
				</Button>
			</form>

			<div className="my-4 flex items-center gap-3">
				<div className="h-px flex-1 bg-white/10" />
				<span className="text-xs uppercase tracking-[0.18em] text-white/38">or</span>
				<div className="h-px flex-1 bg-white/10" />
			</div>

			<Button
				type="button"
				onClick={handleGoogleLogin}
				variant="outline"
				className="h-12 w-full rounded-[16px] !border-white/12 !bg-white/[0.03] !text-white hover:!bg-white/[0.06]"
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
				Continue with Google
			</Button>

			<div className="mt-5 space-y-3">
				<p className="text-center text-sm text-white/58">
					Don&apos;t have an account?{" "}
					<Link href="/signup" className="font-semibold text-white hover:text-[#d8c0ff]">
						Create one
					</Link>
				</p>

				<p className="text-center text-[11px] leading-5 text-white/42">
					By signing in, you agree to our{" "}
					<Link href="/terms-and-conditions" target="_blank" className="text-white/78 hover:text-white">
						Terms & Conditions
					</Link>{" "}
					and{" "}
					<Link href="/privacy-policy" target="_blank" className="text-white/78 hover:text-white">
						Privacy Policy
					</Link>
					.
				</p>
			</div>
		</AuthSplitShell>
	);
}
