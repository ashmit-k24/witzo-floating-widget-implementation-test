"use client";

import AuthSplitShell from "@/components/Organisms/Auth/AuthSplitShell";
import PasswordRequirementList from "@/components/Molecules/Auth/PasswordRequirementList";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { useAuth } from "@/providers/AuthProvider";
import { useResetPassword } from "@/providers/resetPassword";
import { getStrongPasswordValidationError, PASSWORD_POLICY_SUMMARY } from "@/validations/password.validation";
import { ArrowLeft, Eye, EyeOff, Loader2, Lock, ShieldCheck } from "lucide-react";
import Link from "next/link";
import { useRouter, useSearchParams } from "next/navigation";
import { useEffect, useMemo, useState } from "react";
import { toast } from "sonner";

type Step = "FORM" | "SUCCESS";

const INPUT_CLASSNAME =
	"!h-12 !rounded-[16px] !border-white/12 !bg-white/[0.03] !px-4 !text-sm !text-white !shadow-none placeholder:!text-white/32 focus-visible:!border-[#b975ff] focus-visible:!ring-2 focus-visible:!ring-[#a43a7f]/20";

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

	useEffect(() => {
		if (!isAuthLoading && isAuthenticated) {
			router.replace("/dashboard");
		}
	}, [isAuthLoading, isAuthenticated, router]);

	if (!isAuthLoading && isAuthenticated) return null;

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

	const sideTitle =
		step === "SUCCESS" ? "Your password has been updated." : "Choose a new password and lock the old one out.";

	const cardTitle = step === "SUCCESS" ? "Password updated" : "Create a new password";

	return (
		<AuthSplitShell
			sideEyebrow={step === "SUCCESS" ? "All set" : "Secure reset"}
			sideTitle={sideTitle}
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
			stats={[
				{ value: "8+", label: "minimum characters" },
				{ value: "All", label: "old sessions revoked" },
				{ value: "Fast", label: "return to dashboard" },
			]}
		>
			{step === "SUCCESS" ? (
				<div className="space-y-4">
					<div className="rounded-[16px] border border-white/10 bg-white/[0.03] p-4 text-sm leading-6 text-white/70">
						Your password has been changed successfully. Use it the next time you sign in to your Witzo workspace.
					</div>

					<Button asChild className="h-12 w-full rounded-[16px] !border-white !bg-white !text-black hover:!bg-white/92">
						<Link href="/login">Go to login</Link>
					</Button>
				</div>
			) : !hasValidToken ? (
				<div className="space-y-4">
					<div className="rounded-[16px] border border-[#f87171]/25 bg-[#f87171]/10 p-4 text-sm leading-6 text-[#ffd7d7]">
						This password reset link is invalid, incomplete, or has already expired.
					</div>

					<div className="flex flex-col gap-2.5 sm:flex-row">
						<Button
							asChild
							className="h-11 flex-1 rounded-[14px] !border-white !bg-white !text-black hover:!bg-white/92"
						>
							<Link href="/forgot-password">Request a new link</Link>
						</Button>
						<Button
							asChild
							variant="outline"
							className="h-11 flex-1 rounded-[14px] !border-white/12 !bg-white/[0.03] !text-white hover:!bg-white/[0.06]"
						>
							<Link href="/login">Back to login</Link>
						</Button>
					</div>
				</div>
			) : (
				<form onSubmit={handleSubmit} className="space-y-4">
					<div className="space-y-2">
						<label htmlFor="reset-password" className="text-[13px] font-medium text-white/84">
							New password
						</label>
						<div className="relative">
							<Input
								id="reset-password"
								type={showPassword ? "text" : "password"}
								placeholder="At least 8 characters"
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
						<PasswordRequirementList password={password} />
					</div>

					<div className="space-y-2">
						<label htmlFor="reset-confirm-password" className="text-[13px] font-medium text-white/84">
							Confirm new password
						</label>
						<div className="relative">
							<Input
								id="reset-confirm-password"
								type={showConfirmPassword ? "text" : "password"}
								placeholder="Re-enter your new password"
								value={confirmPassword}
								onChange={(event) => setConfirmPassword(event.target.value)}
								className={`${INPUT_CLASSNAME} !pr-12`}
								disabled={isPending}
							/>
							<button
								type="button"
								onClick={() => setShowConfirmPassword((value) => !value)}
								className="absolute right-4 top-1/2 -translate-y-1/2 text-white/40 transition hover:text-white/80"
								tabIndex={-1}
							>
								{showConfirmPassword ? <EyeOff size={18} /> : <Eye size={18} />}
							</button>
						</div>
					</div>

					<Button
						type="submit"
						disabled={isPending}
						className="h-12 w-full rounded-[16px] !border-white !bg-white !text-black hover:!bg-white/92"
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

					<Button
						asChild
						type="button"
						variant="ghost"
						className="h-11 w-full rounded-[14px] text-white/70 hover:bg-white/[0.04] hover:text-white"
					>
						<Link href="/login">
							<ArrowLeft className="h-4 w-4" />
							Back to login
						</Link>
					</Button>
				</form>
			)}
		</AuthSplitShell>
	);
}
