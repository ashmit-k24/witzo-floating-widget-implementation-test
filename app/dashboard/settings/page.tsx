"use client";

import PasswordRequirementList from "@/components/Molecules/Auth/PasswordRequirementList";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { cn } from "@/lib/utils";
import { useAuth } from "@/providers/AuthProvider";
import { useChangePassword, useSettings, useUpdateSettings } from "@/providers/settings";
import { useUsage } from "@/providers/usage";
import { getStrongPasswordValidationError, PASSWORD_POLICY_SUMMARY } from "@/validations/password.validation";
import { ProfileFormValues, profileValidationSchema } from "@/validations/profile.validation";
import { useFormik } from "formik";
import {
	BadgeCheck,
	Building2,
	CircleUserRound,
	Globe,
	House,
	Loader2,
	LockKeyhole,
	Mail,
	ShieldCheck,
} from "lucide-react";
import Link from "next/link";
import { useSearchParams } from "next/navigation";
import { type ReactNode, useMemo, useState } from "react";
import countryList from "react-select-country-list";
import { toast } from "sonner";

type SettingsSection = "overview" | "profile" | "security";

const sectionItems: Array<{
	id: SettingsSection;
	label: string;
	icon: ReactNode;
	description: string;
}> = [
	{
		id: "overview",
		label: "Overview",
		icon: <House className="h-4 w-4" strokeWidth={1.7} />,
		description: "Workspace snapshot and plan details",
	},
	{
		id: "profile",
		label: "Profile",
		icon: <CircleUserRound className="h-4 w-4" strokeWidth={1.7} />,
		description: "Update your contact and company details",
	},
	{
		id: "security",
		label: "Security",
		icon: <LockKeyhole className="h-4 w-4" strokeWidth={1.7} />,
		description: "Manage password access",
	},
];

const panelClassName =
	"rounded-[24px] border border-[#e9edf5] bg-white p-6 shadow-[0_22px_70px_rgba(15,23,42,0.06)] dark:border-white/10 dark:bg-[#0d0d12] dark:shadow-none";
const softPanelClassName =
	"rounded-[20px] border border-[#e9edf5] bg-[#fbfcff] p-5 dark:border-white/8 dark:bg-white/[0.03]";
const inputClassName =
	"!h-12 !rounded-[14px] !border-[#d8deea] !bg-white !px-4 !text-[15px] !text-[#1f2937] !shadow-none focus-visible:!border-[#153e75] focus-visible:!ring-2 focus-visible:!ring-[#153e75]/10 dark:!border-white/12 dark:!bg-white/[0.03] dark:!text-white";
const readonlyInputClassName =
	"!h-12 !rounded-[14px] !border-[#d8deea] !bg-[#f5f7fb] !px-4 !text-[15px] !text-[#667085] !shadow-none dark:!border-white/10 dark:!bg-white/[0.04] dark:!text-white/55";
const selectTriggerClassName =
	"!h-12 !w-full !rounded-[14px] !border-[#d8deea] !bg-white !px-4 !text-[15px] !text-[#1f2937] !shadow-none dark:!border-white/12 dark:!bg-white/[0.03] dark:!text-white";
const selectContentClassName =
	"border border-[#d8deea] bg-white text-[#1f2937] dark:border-white/12 dark:bg-[#111] dark:text-white";

function getWorkspaceName(options: { companyName?: string | null; fullName?: string | null; email?: string | null }) {
	if (options.companyName?.trim()) return options.companyName.trim();
	if (options.fullName?.trim()) return `${options.fullName.trim()}'s Workspace`;
	const emailName = options.email?.split("@")[0]?.trim();
	return emailName ? `${emailName}'s Workspace` : "Your Workspace";
}

function getPlanLabel(planType?: string) {
	if (planType === "enterprise") return "Enterprise";
	if (planType === "standard") return "Standard";
	if (planType === "basic") return "Basic";
	return "Free";
}

export default function SettingsPage() {
	const searchParams = useSearchParams();
	const { user, updateUser } = useAuth();
	const { data: usage } = useUsage();
	const { data: settingsData, isLoading } = useSettings();
	const { mutate: saveSettings, isPending: isSavingSettings } = useUpdateSettings();
	const { mutate: savePassword, isPending: isSavingPassword } = useChangePassword();
	const [currentPassword, setCurrentPassword] = useState("");
	const [newPassword, setNewPassword] = useState("");
	const [confirmPassword, setConfirmPassword] = useState("");

	const settingsUser = settingsData?.user ?? user;
	const activeSection = useMemo<SettingsSection>(() => {
		const section = searchParams.get("section");
		return section === "profile" || section === "security" ? section : "overview";
	}, [searchParams]);
	const countryOptions = useMemo(() => countryList().getData(), []);

	const initialProfileValues = useMemo<ProfileFormValues>(
		() => ({
			full_name: settingsUser?.fullName || "",
			company_name: settingsUser?.companyName || "",
			phone_number: settingsUser?.phoneNumber || "",
			country: settingsUser?.country || "",
			job_title: settingsUser?.jobTitle || "",
			industry: settingsUser?.industry || "",
			company_website: settingsUser?.companyWebsite || "",
		}),
		[settingsUser],
	);

	const profileFormik = useFormik<ProfileFormValues>({
		enableReinitialize: true,
		initialValues: initialProfileValues,
		validationSchema: profileValidationSchema,
		onSubmit: async (values, { setSubmitting }) => {
			saveSettings(values, {
				onSuccess: (response) => {
					if (response?.user) {
						updateUser(response.user);
					}
					toast.success(response?.message || "Settings updated successfully");
				},
				onError: (error: Error) => {
					toast.error(error.message || "Failed to update settings");
				},
				onSettled: () => {
					setSubmitting(false);
				},
			});
		},
	});

	const workspaceName = getWorkspaceName({
		companyName: settingsUser?.companyName,
		fullName: settingsUser?.fullName,
		email: settingsUser?.email,
	});
	const planLabel = getPlanLabel(settingsUser?.plan_type || usage?.planType);
	const hasPassword = Boolean(settingsUser?.hasPassword);

	const handleProfileSubmit = async (event: React.FormEvent<HTMLFormElement>) => {
		event.preventDefault();
		const errors = await profileFormik.validateForm();
		if (Object.keys(errors).length > 0) {
			profileFormik.setTouched(
				{
					full_name: true,
					company_name: true,
					phone_number: true,
					country: true,
					job_title: true,
					industry: true,
					company_website: true,
				},
				true,
			);
			toast.error("Please fix the highlighted fields before saving");
			return;
		}

		await profileFormik.submitForm();
	};

	const handlePasswordSubmit = (event: React.FormEvent<HTMLFormElement>) => {
		event.preventDefault();

		if (hasPassword && !currentPassword.trim()) {
			toast.error("Please enter your current password");
			return;
		}

		const passwordError = getStrongPasswordValidationError(newPassword);
		if (passwordError) {
			toast.error(passwordError);
			return;
		}

		if (newPassword !== confirmPassword) {
			toast.error("New password and confirmation do not match");
			return;
		}

		savePassword(
			{
				currentPassword: currentPassword.trim() || undefined,
				newPassword: newPassword.trim(),
			},
			{
				onSuccess: (response) => {
					updateUser({ hasPassword: response.hasPassword });
					setCurrentPassword("");
					setNewPassword("");
					setConfirmPassword("");
					toast.success(response.message || "Password updated successfully");
				},
				onError: (error: Error) => {
					toast.error(error.message || "Failed to update password");
				},
			},
		);
	};

	if (isLoading && !settingsUser) {
		return (
			<div className="flex min-h-[60vh] items-center justify-center">
				<Loader2 className="h-8 w-8 animate-spin text-[#153e75]" />
			</div>
		);
	}

	return (
		<div className="OverflowPanel px-2">
			<div className="mx-auto rounded-[5px] bg-white px-5 pb-8 dark:bg-[#0A0A0A]">
				<div className="mx-auto pt-6">
					<div className="mb-6">
						<h1 className="text-[36px]! font-normal! text-[#202224] dark:text-white">Settings</h1>
						<p className="!mb-0 text-base text-[#202224]/62 dark:text-white/60">
							Manage workspace details, contact info, and password access from one place.
						</p>
					</div>

					<div className="grid gap-6 xl:grid-cols-[240px_minmax(0,1fr)]">
						<aside className="h-fit rounded-[5px] border border-[#e6ebf2] bg-white p-3 dark:border-white/8 dark:bg-[#0e0e14]">
							<div className="mb-2 px-3 pt-2">
								<p className="text-sm font-semibold text-[#202224] dark:text-white/38">Settings</p>
							</div>

							<nav className="space-y-1">
								{sectionItems.map((section) => {
									const active = activeSection === section.id;
									return (
										<Link
											key={section.id}
											href={`/dashboard/settings${section.id === "overview" ? "" : `?section=${section.id}`}`}
											className={cn(
												"flex items-start gap-3 rounded-[5px] px-4 py-3 transition-colors",
												active
													? "bg-[#F3F4F8] text-white dark:bg-[#24242b]"
													: "text-[#4b5563] hover:bg-[#eef2f7] hover:text-[#111827] dark:text-white/62 dark:hover:bg-white/[0.04] dark:hover:text-white",
											)}
										>
											<span className="mt-0.5 text-[#24242b] dark:text-white">{section.icon}</span>
											<div className="min-w-0">
												<p
													className={cn(
														"text-[15px] font-semibold",
														active ? "text-[#24242b] dark:text-white" : "text-inherit",
													)}
												>
													{section.label}
												</p>
												<p
													className={cn(
														"text-[12px] leading-5",
														active ? "text-[#24242b] dark:text-white" : "text-[#7c8798] dark:text-white/35",
													)}
												>
													{section.description}
												</p>
											</div>
										</Link>
									);
								})}
							</nav>
						</aside>

						<div className="space-y-6">
							{activeSection === "overview" && (
								<>
									<section className={panelClassName}>
										<div className="mb-6">
											<p className="text-[12px] font-semibold uppercase tracking-[0.16em] text-[#8090a7] dark:text-white/35">
												Basic Info
											</p>
										</div>

										<div className="grid gap-6 lg:grid-cols-[minmax(0,1fr)_220px] lg:items-center">
											<div className="space-y-4">
												<div>
													<h3 className="text-[20px] font-semibold text-[#111827] dark:text-white">{workspaceName}</h3>
													<p className="mt-1 text-[15px] text-[#5b6473] dark:text-white/55">
														Keep your account details up to date so billing, onboarding, and chatbot setup stay in sync.
													</p>
												</div>

												<div className="grid gap-3 sm:grid-cols-2">
													<div className={softPanelClassName}>
														<div className="flex items-center gap-3">
															<Mail className="h-5 w-5 text-[#153e75] dark:text-white/70" />
															<div>
																<p className="text-[12px] uppercase tracking-[0.14em] text-[#8090a7] dark:text-white/35">
																	Email
																</p>
																<p className="text-sm font-medium text-[#111827] dark:text-white">
																	{settingsUser?.email || "—"}
																</p>
															</div>
														</div>
													</div>

													<div className={softPanelClassName}>
														<div className="flex items-center gap-3">
															<BadgeCheck className="h-5 w-5 text-[#153e75] dark:text-white/70" />
															<div>
																<p className="text-[12px] uppercase tracking-[0.14em] text-[#8090a7] dark:text-white/35">
																	Plan
																</p>
																<p className="text-sm font-medium text-[#111827] dark:text-white">{planLabel}</p>
															</div>
														</div>
													</div>

													<div className={softPanelClassName}>
														<div className="flex items-center gap-3">
															<Building2 className="h-5 w-5 text-[#153e75] dark:text-white/70" />
															<div>
																<p className="text-[12px] uppercase tracking-[0.14em] text-[#8090a7] dark:text-white/35">
																	Workspace
																</p>
																<p className="text-sm font-medium text-[#111827] dark:text-white">
																	{settingsUser?.companyName || "Not set yet"}
																</p>
															</div>
														</div>
													</div>

													<div className={softPanelClassName}>
														<div className="flex items-center gap-3">
															<Globe className="h-5 w-5 text-[#153e75] dark:text-white/70" />
															<div>
																<p className="text-[12px] uppercase tracking-[0.14em] text-[#8090a7] dark:text-white/35">
																	Website
																</p>
																<p className="text-sm font-medium text-[#111827] dark:text-white">
																	{settingsUser?.companyWebsite || "Not set yet"}
																</p>
															</div>
														</div>
													</div>
												</div>
											</div>
										</div>
									</section>

									<section className="rounded-[24px] bg-[linear-gradient(135deg,#0b2b61_0%,#2457b8_58%,#7db8ef_100%)] px-7 py-7 text-white shadow-[0_24px_80px_rgba(27,74,163,0.22)]">
										<div className="flex flex-col gap-5 lg:flex-row lg:items-center lg:justify-between">
											<div>
												<h3 className="text-[28px] font-semibold tracking-[-0.03em]">Upgrade your workspace</h3>
												<p className="mt-2 text-[15px] text-white/80">
													Unlock more chatbot capacity, premium controls, and a stronger support setup as your traffic
													grows.
												</p>
											</div>

											<Button
												asChild
												className="h-12 rounded-full !border-white !bg-white !px-8 !text-[#153e75] hover:!bg-white/92"
											>
												<Link href="/dashboard/subscription">Upgrade</Link>
											</Button>
										</div>
									</section>
								</>
							)}

							{activeSection === "profile" && (
								<section className={panelClassName}>
									<div className="mb-6">
										<p className="text-[12px] font-semibold uppercase tracking-[0.16em] text-[#8090a7] dark:text-white/35">
											Profile Settings
										</p>
										<h2 className="mt-2 text-[28px] font-semibold tracking-[-0.03em] text-[#153e75] dark:text-white">
											Update your account details
										</h2>
									</div>

									<form className="grid grid-cols-1 gap-4 md:grid-cols-2" onSubmit={handleProfileSubmit}>
										<div className="space-y-1.5">
											<label className="text-[13px] font-medium text-[#1f2937] dark:text-white/84">Full name</label>
											<Input
												name="full_name"
												className={inputClassName}
												value={profileFormik.values.full_name}
												onChange={(event) => {
													const value = event.target.value.replace(/[0-9]/g, "");
													profileFormik.setFieldValue("full_name", value);
												}}
												onBlur={profileFormik.handleBlur}
												disabled={isSavingSettings}
											/>
											{profileFormik.touched.full_name && profileFormik.errors.full_name ? (
												<p className="text-sm text-red-500">{profileFormik.errors.full_name}</p>
											) : null}
										</div>

										<div className="space-y-1.5">
											<label className="text-[13px] font-medium text-[#1f2937] dark:text-white/84">
												Workspace name
											</label>
											<Input
												name="company_name"
												className={inputClassName}
												value={profileFormik.values.company_name}
												onChange={(event) => {
													const value = event.target.value.replace(/[0-9]/g, "");
													profileFormik.setFieldValue("company_name", value);
												}}
												onBlur={profileFormik.handleBlur}
												disabled={isSavingSettings}
											/>
											{profileFormik.touched.company_name && profileFormik.errors.company_name ? (
												<p className="text-sm text-red-500">{profileFormik.errors.company_name}</p>
											) : null}
										</div>

										<div className="space-y-1.5">
											<label className="text-[13px] font-medium text-[#1f2937] dark:text-white/84">Email address</label>
											<Input value={settingsUser?.email || ""} className={readonlyInputClassName} disabled />
										</div>

										<div className="space-y-1.5">
											<label className="text-[13px] font-medium text-[#1f2937] dark:text-white/84">Phone number</label>
											<Input
												name="phone_number"
												className={inputClassName}
												value={profileFormik.values.phone_number}
												onChange={(event) => {
													const value = event.target.value.replace(/[^0-9+]/g, "");
													profileFormik.setFieldValue("phone_number", value);
												}}
												onBlur={profileFormik.handleBlur}
												disabled={isSavingSettings}
											/>
											{profileFormik.touched.phone_number && profileFormik.errors.phone_number ? (
												<p className="text-sm text-red-500">{profileFormik.errors.phone_number}</p>
											) : null}
										</div>

										<div className="space-y-1.5">
											<label className="text-[13px] font-medium text-[#1f2937] dark:text-white/84">Country</label>
											<Select
												value={profileFormik.values.country}
												onValueChange={(value) => {
													profileFormik.setFieldValue("country", value);
													profileFormik.setFieldTouched("country", true, false);
												}}
											>
												<SelectTrigger className={selectTriggerClassName}>
													<SelectValue placeholder="Select country" />
												</SelectTrigger>
												<SelectContent className={selectContentClassName}>
													{countryOptions.map((country) => (
														<SelectItem key={country.value} value={country.label}>
															{country.label}
														</SelectItem>
													))}
												</SelectContent>
											</Select>
											{profileFormik.touched.country && profileFormik.errors.country ? (
												<p className="text-sm text-red-500">{profileFormik.errors.country}</p>
											) : null}
										</div>

										<div className="space-y-1.5">
											<label className="text-[13px] font-medium text-[#1f2937] dark:text-white/84">Job title</label>
											<Input
												name="job_title"
												className={inputClassName}
												value={profileFormik.values.job_title}
												onChange={profileFormik.handleChange}
												onBlur={profileFormik.handleBlur}
												disabled={isSavingSettings}
											/>
											{profileFormik.touched.job_title && profileFormik.errors.job_title ? (
												<p className="text-sm text-red-500">{profileFormik.errors.job_title}</p>
											) : null}
										</div>

										<div className="space-y-1.5">
											<label className="text-[13px] font-medium text-[#1f2937] dark:text-white/84">Industry</label>
											<Input
												name="industry"
												className={inputClassName}
												value={profileFormik.values.industry}
												onChange={(event) => {
													const value = event.target.value.replace(/[0-9]/g, "");
													profileFormik.setFieldValue("industry", value);
												}}
												onBlur={profileFormik.handleBlur}
												disabled={isSavingSettings}
											/>
											{profileFormik.touched.industry && profileFormik.errors.industry ? (
												<p className="text-sm text-red-500">{profileFormik.errors.industry}</p>
											) : null}
										</div>

										<div className="space-y-1.5 md:col-span-2">
											<label className="text-[13px] font-medium text-[#1f2937] dark:text-white/84">
												Company website
											</label>
											<Input
												name="company_website"
												className={inputClassName}
												value={profileFormik.values.company_website}
												onChange={(event) => {
													const value = event.target.value.replace(/\s/g, "");
													profileFormik.setFieldValue("company_website", value);
												}}
												onBlur={profileFormik.handleBlur}
												disabled={isSavingSettings}
											/>
											{profileFormik.touched.company_website && profileFormik.errors.company_website ? (
												<p className="text-sm text-red-500">{profileFormik.errors.company_website}</p>
											) : null}
										</div>

										<div className="md:col-span-2 flex justify-end pt-2">
											<Button
												type="submit"
												disabled={isSavingSettings || profileFormik.isSubmitting}
												className="h-12 rounded-[16px] !border-[#153e75] !bg-[#153e75] !px-7 hover:!bg-[#11355f]"
											>
												{isSavingSettings || profileFormik.isSubmitting ? (
													<>
														<Loader2 className="h-4 w-4 animate-spin" />
														Saving...
													</>
												) : (
													"Save profile"
												)}
											</Button>
										</div>
									</form>
								</section>
							)}

							{activeSection === "security" && (
								<section className={panelClassName}>
									<div className="mb-6">
										<p className="text-[12px] font-semibold uppercase tracking-[0.16em] text-[#8090a7] dark:text-white/35">
											Security
										</p>
										<h2 className="mt-2 text-[28px] font-semibold tracking-[-0.03em] text-[#153e75] dark:text-white">
											{hasPassword ? "Change your password" : "Set a password"}
										</h2>
										<p className="mt-2 text-[15px] text-[#5b6473] dark:text-white/55">
											{hasPassword
												? "Update your login password. Other active sessions will be signed out automatically."
												: "Add a password so you can sign in directly with your email as well."}
										</p>
										<p className="mt-2 text-[13px] leading-6 text-[#5b6473] dark:text-white/45">
											{PASSWORD_POLICY_SUMMARY}
										</p>
									</div>

									<form className="grid grid-cols-1 gap-4 md:grid-cols-2" onSubmit={handlePasswordSubmit}>
										{hasPassword && (
											<div className="space-y-1.5 md:col-span-2">
												<label className="text-[13px] font-medium text-[#1f2937] dark:text-white/84">
													Current password
												</label>
												<Input
													type="password"
													className={inputClassName}
													value={currentPassword}
													onChange={(event) => setCurrentPassword(event.target.value)}
													disabled={isSavingPassword}
												/>
											</div>
										)}

										<div className="space-y-1.5">
											<label className="text-[13px] font-medium text-[#1f2937] dark:text-white/84">New password</label>
											<Input
												type="password"
												className={inputClassName}
												value={newPassword}
												onChange={(event) => setNewPassword(event.target.value)}
												disabled={isSavingPassword}
											/>
											<PasswordRequirementList password={newPassword} className="pt-1" />
										</div>

										<div className="space-y-1.5">
											<label className="text-[13px] font-medium text-[#1f2937] dark:text-white/84">
												Confirm new password
											</label>
											<Input
												type="password"
												className={inputClassName}
												value={confirmPassword}
												onChange={(event) => setConfirmPassword(event.target.value)}
												disabled={isSavingPassword}
											/>
										</div>

										<div className={cn(softPanelClassName, "md:col-span-2")}>
											<div className="flex items-start gap-3">
												<ShieldCheck className="mt-0.5 h-5 w-5 text-[#153e75] dark:text-white/70" />
												<p className="mb-0 text-sm leading-6 text-[#5b6473] dark:text-white/55">
													Use a strong password. When you save a new password, your other active sessions are revoked
													for security.
												</p>
											</div>
										</div>

										<div className="md:col-span-2 flex justify-end pt-2">
											<Button
												type="submit"
												disabled={isSavingPassword}
												className="h-12 rounded-[16px] !border-[#153e75] !bg-[#153e75] !px-7 hover:!bg-[#11355f]"
											>
												{isSavingPassword ? (
													<>
														<Loader2 className="h-4 w-4 animate-spin" />
														Saving...
													</>
												) : hasPassword ? (
													"Update password"
												) : (
													"Set password"
												)}
											</Button>
										</div>
									</form>
								</section>
							)}
						</div>
					</div>
				</div>
			</div>
		</div>
	);
}
