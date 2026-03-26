"use client";

import AuthSplitShell from "@/components/Organisms/Auth/AuthSplitShell";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { FloatingLabelInput } from "@/components/ui/floating-label-input";
import { useAuth } from "@/providers/AuthProvider";
import { useForgotPassword } from "@/providers/forgotPassword";
import { ArrowLeft, Loader2, MailCheck } from "lucide-react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useEffect, useState } from "react";
import { toast } from "sonner";

type Step = "FORM" | "SENT";

const INPUT_CLASSNAME =
	"h-[50px]! font-light! rounded-[8px]! border-[#E2E4E9]! bg-white! px-4! pt-4! text-sm! text-gray-900! shadow-none! focus-visible:ring-[0.3px]! focus-visible:ring-[#000000bf]! transition-all";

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
		>
			{step === "SENT" ? (
				<div className="space-y-4">
					<div className="rounded-[16px] border border-gray-100 bg-gray-50/50 p-4 text-sm leading-6 text-gray-600">
						If the email you entered belongs to a Witzo account, the reset link is already on its way. Check spam or
						promotions if you do not see it in a minute or two.
					</div>

					<div className="flex flex-col gap-2.5 sm:flex-row">
						<Button
							type="button"
							variant="outline"
							className="h-[50px] flex-1 rounded-full border-[1.5px] border-[#E2E4E9] bg-white text-gray-800 hover:bg-gray-50"
							onClick={() => setStep("FORM")}
						>
							Change email
						</Button>
						<Button asChild variant="default" className="h-[50px] flex-1 rounded-full border-0 text-white font-medium">
							<Link href="/login">Back to login</Link>
						</Button>
					</div>
				</div>
			) : (
				<form onSubmit={handleSubmit} className="space-y-4">
					<div className="space-y-4 pt-4">
						<FloatingLabelInput
							id="forgot-password-email"
							type="email"
							label="Work email"
							value={email}
							onChange={(event) => setEmail(event.target.value)}
							className={INPUT_CLASSNAME}
							disabled={isPending}
						/>
					</div>

					<Button
						type="submit"
						variant="default"
						disabled={isPending}
						className="h-[50px] w-full rounded-full border-0 text-white font-medium text-base mt-4!"
					>
						{isPending ? (
							<>
								<Loader2 className="h-5 w-5 animate-spin mr-2" />
								Sending...
							</>
						) : (
							<>
								<MailCheck className="h-4 w-4 mr-2" />
								Send reset link
							</>
						)}
					</Button>

					<Button
						asChild
						type="button"
						variant="ghost"
						className="h-11 w-full rounded-full bg-white hover:bg-gray-50 border border-gray-200 hover:border  text-gray-900"
					>
						<Link href="/login" className="flex items-center justify-center gap-2">
							<ArrowLeft className="h-4 w-4" />
							Back to login
						</Link>
					</Button>
				</form>
			)}
		</AuthSplitShell>
	);
}
