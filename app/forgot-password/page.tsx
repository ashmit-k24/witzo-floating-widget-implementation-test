"use client";

import AuthSplitShell from "@/components/Organisms/Auth/AuthSplitShell";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { useAuth } from "@/providers/AuthProvider";
import { useForgotPassword } from "@/providers/forgotPassword";
import { ArrowLeft, Loader2, MailCheck } from "lucide-react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useEffect, useState } from "react";
import { toast } from "sonner";

type Step = "FORM" | "SENT";

const INPUT_CLASSNAME =
	"!h-12 !rounded-[16px] !border-white/12 !bg-white/[0.03] !px-4 !text-sm !text-white !shadow-none placeholder:!text-white/32 focus-visible:!border-[#b975ff] focus-visible:!ring-2 focus-visible:!ring-[#a43a7f]/20";

export default function ForgotPasswordPage() {
	const [email, setEmail] = useState("");
	const [step, setStep] = useState<Step>("FORM");
	const router = useRouter();
	const { isAuthenticated, isLoading: isAuthLoading } = useAuth();
	const { mutate: requestReset, isPending } = useForgotPassword();

	useEffect(() => {
		if (!isAuthLoading && isAuthenticated) {
			router.replace("/dashboard");
		}
	}, [isAuthLoading, isAuthenticated, router]);

	if (!isAuthLoading && isAuthenticated) return null;

	const handleSubmit = (event: React.FormEvent) => {
		event.preventDefault();

		const normalizedEmail = email.trim().toLowerCase();
		if (!normalizedEmail) {
			toast.error("Please enter your email address");
			return;
		}

		if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(normalizedEmail)) {
			toast.error("Please enter a valid email address");
			return;
		}

		requestReset(
			{ email: normalizedEmail },
			{
				onSuccess: (data) => {
					if (!data?.success) {
						toast.error(data?.message || "Unable to send reset link");
						return;
					}

					setEmail(normalizedEmail);
					setStep("SENT");
					toast.success(data.message || "Password reset link sent");
				},
				onError: (error: Error) => {
					toast.error(error.message || "Unable to send reset link");
				},
			},
		);
	};

	return (
		<AuthSplitShell
			sideEyebrow={step === "SENT" ? "Check your inbox" : "Password recovery"}
			sideTitle={
				step === "SENT"
					? "Your secure reset link is on the way."
					: "Reset your Witzo password without losing your setup."
			}
			sideDescription={
				step === "SENT"
					? "If the email matches an account, we sent a time-limited link you can use to choose a new password and get back into your dashboard safely."
					: "Enter the work email you use for Witzo and we will send a secure reset link. The link is time-limited and revokes old sessions once your password is changed."
			}
			cardTitle={step === "SENT" ? "Check your email" : "Forgot your password?"}
			cardDescription={
				step === "SENT"
					? `We sent instructions to ${email}. The link expires automatically, so it is best to open it soon.`
					: "We will email you a secure link to set a new password."
			}
			stats={[
				{ value: "30 min", label: "reset link lifetime" },
				{ value: "1 click", label: "to start recovery" },
				{ value: "Secure", label: "session revocation" },
			]}
		>
			{step === "SENT" ? (
				<div className="space-y-4">
					<div className="rounded-[16px] border border-white/10 bg-white/[0.03] p-4 text-sm leading-6 text-white/70">
						If the email you entered belongs to a Witzo account, the reset link is already on its way. Check spam or
						promotions if you do not see it in a minute or two.
					</div>

					<div className="flex flex-col gap-2.5 sm:flex-row">
						<Button
							type="button"
							variant="outline"
							className="h-11 flex-1 rounded-[14px] !border-white/12 !bg-white/[0.03] !text-white hover:!bg-white/[0.06]"
							onClick={() => setStep("FORM")}
						>
							Use another email
						</Button>
						<Button
							asChild
							className="h-11 flex-1 rounded-[14px] !border-white !bg-white !text-black hover:!bg-white/92"
						>
							<Link href="/login">Back to login</Link>
						</Button>
					</div>
				</div>
			) : (
				<form onSubmit={handleSubmit} className="space-y-4">
					<div className="space-y-2">
						<label htmlFor="forgot-password-email" className="text-[13px] font-medium text-white/84">
							Work email
						</label>
						<Input
							id="forgot-password-email"
							type="email"
							placeholder="name@company.com"
							value={email}
							onChange={(event) => setEmail(event.target.value)}
							className={INPUT_CLASSNAME}
							disabled={isPending}
						/>
					</div>

					<Button
						type="submit"
						disabled={isPending}
						className="h-12 w-full rounded-[16px] !border-white !bg-white !text-black hover:!bg-white/92"
					>
						{isPending ? (
							<>
								<Loader2 className="h-4 w-4 animate-spin" />
								Sending reset link...
							</>
						) : (
							<>
								<MailCheck className="h-4 w-4" />
								Send reset link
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
