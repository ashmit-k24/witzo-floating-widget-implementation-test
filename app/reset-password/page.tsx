"use client";

import AuthSplitShell from "@/components/Organisms/Auth/AuthSplitShell";
import { Button } from "@/components/ui/button";
import { FloatingLabelInput } from "@/components/ui/floating-label-input";
import { useAuth } from "@/providers/AuthProvider";
import { useResetPassword } from "@/providers/resetPassword";
import { getStrongPasswordValidationError, PASSWORD_POLICY_SUMMARY } from "@/validations/password.validation";
import { ArrowLeft, Eye, EyeOff, Loader2, ShieldCheck } from "lucide-react";
import Link from "next/link";
import { useRouter, useSearchParams } from "next/navigation";
import { useEffect, useMemo, useState } from "react";
import { toast } from "sonner";

type Step = "FORM" | "SUCCESS";

const INPUT_CLASSNAME =
	"h-[50px]! font-light! rounded-[8px]! border-[#E2E4E9]! bg-white! px-4! pt-4! text-sm! text-gray-900! shadow-none! focus-visible:ring-[0.3px]! focus-visible:ring-[#000000bf]! transition-all";

const SPECIAL_CHARACTER_REGEX = /[^A-Za-z0-9]/;

export default function ResetPasswordPage() {
	const [password, setPassword] = useState("");
	const [confirmPassword, setConfirmPassword] = useState("");
	const [showPassword, setShowPassword] = useState(false);
	const [showConfirmPassword, setShowConfirmPassword] = useState(false);
	const [step, setStep] = useState<Step>("FORM");
	const router = useRouter();
	const searchParams = useSearchParams();
	const { isAuthenticated, isLoading: isAuthLoading } = useAuth();
	const { mutate: submitReset, isPending } = useResetPassword();

	const token = useMemo(() => (searchParams.get("token") || "").trim(), [searchParams]);
	const hasValidToken = /^[a-f0-9]{64}$/i.test(token);

	// Password strength calculation (matching signup page)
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

	const handleSubmit = (event: React.FormEvent) => {
		event.preventDefault();

		if (!hasValidToken) {
			toast.error("This reset link is invalid or incomplete");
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

		submitReset(
			{ token, password },
			{
				onSuccess: (data) => {
					if (!data?.success) {
						toast.error(data?.message || "Unable to reset password");
						return;
					}

					setStep("SUCCESS");
					toast.success(data.message || "Password updated successfully");
				},
				onError: (error: Error) => {
					toast.error(error.message || "Unable to reset password");
				},
			},
		);
	};

	const cardTitle = step === "SUCCESS" ? "Password updated" : "Create a new password";

	return (
		<AuthSplitShell
			sideEyebrow={step === "SUCCESS" ? "All set" : "Secure reset"}
			sideTitle={
				step === "SUCCESS" ? "Your password has been updated." : "Choose a new password and lock the old one out."
			}
			sideDescription={
				step === "SUCCESS"
					? "Your old sessions have been revoked for safety. Log back in with your new password to return to the dashboard."
					: "This reset link lets you safely replace your password. Once the new password is saved, existing sessions are signed out to protect your account."
			}
			cardTitle={cardTitle}
			cardDescription={
				step === "SUCCESS"
					? "Use your new password the next time you sign in."
					: hasValidToken
						? PASSWORD_POLICY_SUMMARY
						: "This reset link is missing or invalid. Request a fresh one to continue."
			}
		>
			{step === "SUCCESS" ? (
				<div className="space-y-4">
					<div className="rounded-[16px] border border-[#E2E4E9] bg-gray-50 p-4 text-sm leading-6 text-gray-700">
						Your password has been changed successfully. Use it the next time you sign in to your Witzo workspace.
					</div>

					<Button
						asChild
						className="h-[50px] w-full rounded-full border-0 bg-linear-to-r from-[#C32B9B] to-[#E3416F] text-white font-medium text-base"
					>
						<Link href="/login">Go to login</Link>
					</Button>
				</div>
			) : !hasValidToken ? (
				<div className="space-y-4">
					<div className="rounded-[16px] border border-[#f87171]/25 bg-[#f87171]/10 p-4 text-sm leading-6 text-[#7f1d1d]">
						This password reset link is invalid, incomplete, or has already expired.
					</div>

					<div className="flex flex-col gap-2.5 sm:flex-row">
						<Button
							asChild
							className="h-[50px] flex-1 rounded-full border-0 bg-linear-to-r from-[#C32B9B] to-[#E3416F] text-white font-medium shadow-none"
						>
							<Link href="/forgot-password">Request a new link</Link>
						</Button>
						<Button
							asChild
							variant="outline"
							className="h-[50px] flex-1 rounded-full border-[1.5px] border-[#E2E4E9] bg-white text-gray-800 hover:bg-black hover:text-white transition-all font-semibold shadow-none"
						>
							<Link href="/login">Back to login</Link>
						</Button>
					</div>
				</div>
			) : (
				<form onSubmit={handleSubmit} className="space-y-3 pt-3">
					<div className="space-y-1">
						<div className="relative">
							<FloatingLabelInput
								id="reset-password"
								type={showPassword ? "text" : "password"}
								label="New password"
								value={password}
								onChange={(event) => setPassword(event.target.value)}
								className={`${INPUT_CLASSNAME} pr-12!`}
								disabled={isPending}
							/>
							<button
								type="button"
								onClick={() => setShowPassword((value) => !value)}
								className="absolute right-4 top-1/2 -translate-y-1/2 text-gray-400 transition hover:text-gray-600 pt-1"
								tabIndex={-1}
							>
								{showPassword ? <EyeOff size={17} /> : <Eye size={17} />}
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
								id="reset-confirm-password"
								type={showConfirmPassword ? "text" : "password"}
								label="Confirm new password"
								value={confirmPassword}
								onChange={(event) => setConfirmPassword(event.target.value)}
								className={`${INPUT_CLASSNAME} pr-12!`}
								disabled={isPending}
							/>
							<button
								type="button"
								onClick={() => setShowConfirmPassword((value) => !value)}
								className="absolute right-4 top-1/2 -translate-y-1/2 text-gray-400 transition hover:text-gray-600 pt-1"
								tabIndex={-1}
							>
								{showConfirmPassword ? <EyeOff size={17} /> : <Eye size={17} />}
							</button>
						</div>
					</div>

					<Button
						type="submit"
						disabled={isPending}
						className="h-[50px] w-full rounded-full border-0 bg-linear-to-r from-[#C32B9B] to-[#E3416F] text-white font-medium text-base mt-2!"
					>
						{isPending ? (
							<>
								<Loader2 className="h-4 w-4 animate-spin" />
								Updating password...
							</>
						) : (
							<>
								<ShieldCheck className="h-4 w-4" />
								Save new password
							</>
						)}
					</Button>

					<div className="pt-2">
						<Button
							asChild
							type="button"
							variant="ghost"
							className="h-11 w-full rounded-full text-gray-500 hover:bg-gray-50 hover:text-gray-900"
						>
							<Link href="/login">
								<ArrowLeft className="h-4 w-4" />
								Back to login
							</Link>
						</Button>
					</div>
				</form>
			)}
		</AuthSplitShell>
	);
}
