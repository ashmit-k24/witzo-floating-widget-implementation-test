"use client";

import DashboardSidebar from "@/components/Organisms/Dashboard/DashboardSidebar";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { frontendAxios } from "@/config/axios";
import { cn } from "@/lib/utils";
import { useAuth } from "@/providers/AuthProvider";
import { DashboardProvider, useDashboard } from "@/providers/DashboardContext";
import { DashboardThemeProvider, useDashboardTheme } from "@/providers/DashboardThemeProvider";
import NavLogo from "@/public/assets/witzo-logo.svg";
import { getUsernameFromEmail } from "@/utils/getUsernameFromEmail";
import { ProfileFormValues, profileValidationSchema } from "@/validations/profile.validation";
import axios from "axios";
import { useFormik } from "formik";
import { LogOut as LogOutIcon, Menu, Moon, SunMedium } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { useEffect, useMemo, useState } from "react";
import countryList from "react-select-country-list";
import { toast } from "sonner";

const profileInputClassName =
	"h-12 rounded-lg border border-[#7D7D89] bg-transparent px-3 text-sm text-white shadow-none placeholder:text-gray-400";
const profileSelectTriggerClassName =
	"h-12 w-full rounded-lg border border-[#7D7D89] bg-transparent px-3 py-6 text-sm text-white shadow-none";
const profileSelectContentClassName = "border border-[#7D7D89] bg-[#161616] text-white z-[9999]";

function DashboardLayoutInner({ children }: { children: React.ReactNode }) {
	const { user, isLoading, updateUser, logout } = useAuth();
	const { showSidebar, setShowSidebar, isMobileOpen, setIsMobileOpen } = useDashboard();
	const { isDarkMode, toggleTheme } = useDashboardTheme();
	const pathname = usePathname();
	const router = useRouter();
	const shouldRequireProfileCompletion = Boolean(user?.requiresProfileCompletion) && !user?.profileCompleted;
	const [isProfileOpen, setIsProfileOpen] = useState(false);
	const [isEditProfileOpen, setIsEditProfileOpen] = useState(false);

	const planLabel =
		user?.plan_type === "enterprise"
			? "Enterprise"
			: user?.plan_type === "standard"
				? "Standard"
				: user?.plan_type === "basic"
					? "Basic"
					: "Free";

	const initialProfileValues = useMemo<ProfileFormValues>(
		() => ({
			full_name: user?.fullName || "",
			company_name: user?.companyName || "",
			phone_number: user?.phoneNumber || "",
			country: user?.country || "",
			job_title: user?.jobTitle || "",
			industry: user?.industry || "",
			company_website: user?.companyWebsite || "",
		}),
		[user],
	);
	const countryOptions = useMemo(() => countryList().getData(), []);

	const profileFormik = useFormik<ProfileFormValues>({
		enableReinitialize: true,
		initialValues: initialProfileValues,
		validationSchema: profileValidationSchema,
		onSubmit: async (values, { setSubmitting }) => {
			try {
				const response = await frontendAxios.put("/auth/profile", values);
				const updatedUser = response.data?.user;
				if (updatedUser) {
					updateUser(updatedUser);
				}
				setIsEditProfileOpen(false);
				toast.success("Profile updated successfully");
			} catch (error: unknown) {
				const message = axios.isAxiosError<{ message?: string }>(error)
					? (error.response?.data?.message ?? error.message ?? "Failed to update profile")
					: error instanceof Error
						? error.message
						: "Failed to update profile";
				toast.error(message);
			} finally {
				setSubmitting(false);
			}
		},
	});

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
			toast.error("Please fix the highlighted profile errors");
			return;
		}
		await profileFormik.submitForm();
	};

	const profileCompletionModal = shouldRequireProfileCompletion ? (
		<div className="fixed inset-0 z-[100] bg-black/55 backdrop-blur-[5px] flex items-center justify-center p-4">
			<div className="w-full max-w-2xl rounded-2xl bg-[#161616] p-6 text-white">
				<div className="flex items-start justify-between gap-4">
					<div>
						<h2 className="text-2xl font-semibold text-white">Complete Your Profile</h2>
						<p className="mt-1 text-sm text-gray-400">
							Please complete these details to continue using your dashboard.
						</p>
					</div>
				</div>

				<form className="mt-5 grid grid-cols-1 md:grid-cols-2 gap-3" onSubmit={handleProfileSubmit}>
					<div className="space-y-1">
						<Input
							name="full_name"
							className={profileInputClassName}
							placeholder="Full Name"
							value={profileFormik.values.full_name}
							onChange={(e) => {
								const value = e.target.value.replace(/[0-9]/g, "");
								profileFormik.setFieldValue("full_name", value);
							}}
							onBlur={profileFormik.handleBlur}
						/>
						{profileFormik.touched.full_name && profileFormik.errors.full_name ? (
							<p className="text-sm text-red-600 !mb-0">{profileFormik.errors.full_name}</p>
						) : null}
					</div>
					<div className="space-y-1">
						<Input
							name="company_name"
							className={profileInputClassName}
							placeholder="Company Name"
							value={profileFormik.values.company_name}
							onChange={(e) => {
								const value = e.target.value.replace(/[0-9]/g, "");
								profileFormik.setFieldValue("company_name", value);
							}}
							onBlur={profileFormik.handleBlur}
						/>
						{profileFormik.touched.company_name && profileFormik.errors.company_name ? (
							<p className="text-sm text-red-600 !mb-0">{profileFormik.errors.company_name}</p>
						) : null}
					</div>
					<div className="space-y-1">
						<Input
							name="phone_number"
							className={profileInputClassName}
							placeholder="Phone Number"
							value={profileFormik.values.phone_number}
							onChange={(e) => {
								const value = e.target.value.replace(/[^0-9+]/g, "");
								profileFormik.setFieldValue("phone_number", value);
							}}
							onBlur={profileFormik.handleBlur}
						/>
						{profileFormik.touched.phone_number && profileFormik.errors.phone_number ? (
							<p className="text-sm text-red-600 !mb-0">{profileFormik.errors.phone_number}</p>
						) : null}
					</div>
					<div className="space-y-1">
						<Select
							value={profileFormik.values.country}
							onValueChange={(value) => {
								profileFormik.setFieldValue("country", value);
								profileFormik.setFieldTouched("country", true, false);
							}}
						>
							<SelectTrigger className={profileSelectTriggerClassName}>
								<SelectValue placeholder="Country" />
							</SelectTrigger>
							<SelectContent className={profileSelectContentClassName}>
								{countryOptions.map((country) => (
									<SelectItem key={country.value} value={country.label}>
										{country.label}
									</SelectItem>
								))}
							</SelectContent>
						</Select>
						{profileFormik.touched.country && profileFormik.errors.country ? (
							<p className="text-sm text-red-600 !mb-0">{profileFormik.errors.country}</p>
						) : null}
					</div>
					<div className="space-y-1">
						<Input
							name="job_title"
							className={profileInputClassName}
							placeholder="Job Title"
							value={profileFormik.values.job_title}
							onChange={profileFormik.handleChange}
							onBlur={profileFormik.handleBlur}
						/>
						{profileFormik.touched.job_title && profileFormik.errors.job_title ? (
							<p className="text-sm text-red-600 !mb-0">{profileFormik.errors.job_title}</p>
						) : null}
					</div>
					<div className="space-y-1">
						<Input
							name="industry"
							className={profileInputClassName}
							placeholder="Industry"
							value={profileFormik.values.industry}
							onChange={(e) => {
								const value = e.target.value.replace(/[0-9]/g, "");
								profileFormik.setFieldValue("industry", value);
							}}
							onBlur={profileFormik.handleBlur}
						/>
						{profileFormik.touched.industry && profileFormik.errors.industry ? (
							<p className="text-sm text-red-600 !mb-0">{profileFormik.errors.industry}</p>
						) : null}
					</div>
					<div className="space-y-1 md:col-span-2">
						<Input
							name="company_website"
							className={profileInputClassName}
							placeholder="Company Website"
							value={profileFormik.values.company_website}
							onChange={(e) => {
								const value = e.target.value.replace(/\s/g, "");
								profileFormik.setFieldValue("company_website", value);
							}}
							onBlur={profileFormik.handleBlur}
						/>
						{profileFormik.touched.company_website && profileFormik.errors.company_website ? (
							<p className="text-sm text-red-600 !mb-0">{profileFormik.errors.company_website}</p>
						) : null}
					</div>
					<div className="md:col-span-2 mt-5 flex items-center justify-end">
						<Button type="submit" disabled={profileFormik.isSubmitting} variant={"step_button"}>
							{profileFormik.isSubmitting ? "Saving..." : "Save And Continue"}
						</Button>
					</div>
				</form>
			</div>
		</div>
	) : null;

	const editProfileModal = isEditProfileOpen ? (
		<div className="fixed inset-0 z-[100] bg-black/55 backdrop-blur-[5px] flex items-center justify-center p-4">
			<div className="w-full max-w-2xl rounded-2xl bg-[#161616] p-6 text-white">
				<div className="flex items-start justify-between gap-4">
					<div>
						<h2 className="text-2xl font-semibold text-white">Update Profile</h2>
						<p className="mt-1 text-sm text-gray-400">You can edit profile details here.</p>
					</div>
					<button
						type="button"
						onClick={() => setIsEditProfileOpen(false)}
						className="text-sm cursor-pointer text-gray-400 hover:text-white"
					>
						Close
					</button>
				</div>

				<form className="mt-5 grid grid-cols-1 md:grid-cols-2 gap-3" onSubmit={handleProfileSubmit}>
					<div className="space-y-1">
						<Input
							className="h-12 w-full rounded-lg border border-[#7D7D89] bg-gray-800 px-3 text-sm text-gray-400 shadow-none cursor-not-allowed"
							value={user?.email || ""}
							disabled
							placeholder="Email"
						/>
					</div>
					<div className="space-y-1">
						<Input
							name="full_name"
							className={profileInputClassName}
							placeholder="Full Name"
							value={profileFormik.values.full_name}
							onChange={(e) => {
								const value = e.target.value.replace(/[0-9]/g, "");
								profileFormik.setFieldValue("full_name", value);
							}}
							onBlur={profileFormik.handleBlur}
						/>
						{profileFormik.touched.full_name && profileFormik.errors.full_name ? (
							<p className="text-sm text-red-400 !mb-0">{profileFormik.errors.full_name}</p>
						) : null}
					</div>
					<div className="space-y-1">
						<Input
							name="company_name"
							className={profileInputClassName}
							placeholder="Company Name"
							value={profileFormik.values.company_name}
							onChange={(e) => {
								const value = e.target.value.replace(/[0-9]/g, "");
								profileFormik.setFieldValue("company_name", value);
							}}
							onBlur={profileFormik.handleBlur}
						/>
						{profileFormik.touched.company_name && profileFormik.errors.company_name ? (
							<p className="text-sm text-red-400 !mb-0">{profileFormik.errors.company_name}</p>
						) : null}
					</div>
					<div className="space-y-1">
						<Input
							name="phone_number"
							className={profileInputClassName}
							placeholder="Phone Number"
							value={profileFormik.values.phone_number}
							onChange={(e) => {
								const value = e.target.value.replace(/[^0-9+]/g, "");
								profileFormik.setFieldValue("phone_number", value);
							}}
							onBlur={profileFormik.handleBlur}
						/>
						{profileFormik.touched.phone_number && profileFormik.errors.phone_number ? (
							<p className="text-sm text-red-400 !mb-0">{profileFormik.errors.phone_number}</p>
						) : null}
					</div>
					<div className="space-y-1">
						<Select
							value={profileFormik.values.country}
							onValueChange={(value) => {
								profileFormik.setFieldValue("country", value);
								profileFormik.setFieldTouched("country", true, false);
							}}
						>
							<SelectTrigger className={profileSelectTriggerClassName}>
								<SelectValue placeholder="Country" />
							</SelectTrigger>
							<SelectContent className={profileSelectContentClassName}>
								{countryOptions.map((country) => (
									<SelectItem key={country.value} value={country.label}>
										{country.label}
									</SelectItem>
								))}
							</SelectContent>
						</Select>
						{profileFormik.touched.country && profileFormik.errors.country ? (
							<p className="text-sm text-red-400 !mb-0">{profileFormik.errors.country}</p>
						) : null}
					</div>
					<div className="space-y-1">
						<Input
							name="job_title"
							className={profileInputClassName}
							placeholder="Job Title"
							value={profileFormik.values.job_title}
							onChange={profileFormik.handleChange}
							onBlur={profileFormik.handleBlur}
						/>
						{profileFormik.touched.job_title && profileFormik.errors.job_title ? (
							<p className="text-sm text-red-400 !mb-0">{profileFormik.errors.job_title}</p>
						) : null}
					</div>
					<div className="space-y-1">
						<Input
							name="industry"
							className={profileInputClassName}
							placeholder="Industry"
							value={profileFormik.values.industry}
							onChange={(e) => {
								const value = e.target.value.replace(/[0-9]/g, "");
								profileFormik.setFieldValue("industry", value);
							}}
							onBlur={profileFormik.handleBlur}
						/>
						{profileFormik.touched.industry && profileFormik.errors.industry ? (
							<p className="text-sm text-red-400 !mb-0">{profileFormik.errors.industry}</p>
						) : null}
					</div>
					<div className="space-y-1 md:col-span-2">
						<Input
							name="company_website"
							className={profileInputClassName}
							placeholder="Company Website"
							value={profileFormik.values.company_website}
							onChange={(e) => {
								const value = e.target.value.replace(/\s/g, "");
								profileFormik.setFieldValue("company_website", value);
							}}
							onBlur={profileFormik.handleBlur}
						/>
						{profileFormik.touched.company_website && profileFormik.errors.company_website ? (
							<p className="text-sm text-red-400 !mb-0">{profileFormik.errors.company_website}</p>
						) : null}
					</div>
					<div className="md:col-span-2 flex items-center justify-end gap-2 mt-5">
						<button
							type="button"
							onClick={() => setIsEditProfileOpen(false)}
							className="h-12 px-7 rounded-lg border border-[#7D7D89] text-sm cursor-pointer text-white/70 hover:text-white"
						>
							Cancel
						</button>
						<button
							type="submit"
							disabled={profileFormik.isSubmitting}
							className="h-12 px-7 rounded-lg bg-white text-black disabled:opacity-60 cursor-pointer font-semibold hover:bg-white/90"
						>
							{profileFormik.isSubmitting ? "Saving..." : "Save"}
						</button>
					</div>
				</form>
			</div>
		</div>
	) : null;

	useEffect(() => {
		if (!isLoading && user && !user.onboardingCompleted && pathname !== "/dashboard") {
			router.replace("/dashboard");
			return;
		}
	}, [isLoading, pathname, router, user]);

	useEffect(() => {
		if (pathname !== "/dashboard") {
			setShowSidebar(true);
		}
	}, [pathname, setShowSidebar]);

	if (isLoading) {
		return (
			<div className="flex items-center justify-center h-screen">
				<div className="animate-spin rounded-full h-12 w-12 border-t-2 border-b-2 border-blue-600"></div>
			</div>
		);
	}

	if (!user) {
		return null;
	}

	if (!showSidebar) {
		return (
			<div className="dashboard-shell relative min-h-screen bg-linear-to-br from-gray-50 via-white to-gray-100 dark:from-[#050505] dark:via-[#09090b] dark:to-[#111113]">
				{children}
				{profileCompletionModal}
			</div>
		);
	}

	return (
		<div className="dashboard-shell relative flex h-screen overflow-hidden bg-white transition-colors duration-300 dark:bg-[#08080f]">
			<DashboardSidebar
				isOpen={isMobileOpen}
				onClose={() => setIsMobileOpen(false)}
				onOpenSettings={() => {
					profileFormik.resetForm();
					setIsEditProfileOpen(true);
				}}
			/>

			<div className="flex flex-1 flex-col overflow-hidden">
				{/* ── Desktop top navbar ── */}
				<header className="hidden md:flex h-14 shrink-0 items-center justify-between border-b border-gray-100 bg-white px-5 shadow-[0_1px_0_0_#f0f0f0] dark:border-white/10 dark:bg-black dark:shadow-none">
					<div />
					<div className="flex items-center gap-2">
						{/* Theme toggle */}
						<button
							type="button"
							aria-label={`Switch to ${isDarkMode ? "light" : "dark"} mode`}
							onClick={toggleTheme}
							className={cn(
								"relative flex items-center rounded-full border px-1 transition-all duration-300 h-7 w-[52px]",
								isDarkMode ? "border-white/20 bg-white/10" : "border-black/15 bg-gray-100",
							)}
						>
							<span
								className={cn(
									"absolute top-1/2 h-5 w-5 -translate-y-1/2 rounded-full transition-all duration-300",
									isDarkMode ? "left-[4px] bg-white/80" : "left-[26px] bg-black",
								)}
							/>
							<span className="relative z-10 flex w-full items-center justify-between px-0.5">
								<Moon className={cn("h-3 w-3", isDarkMode ? "text-black" : "text-gray-400")} />
								<SunMedium className={cn("h-3 w-3", isDarkMode ? "text-white/60" : "text-white")} />
							</span>
						</button>

						{/* User avatar + dropdown */}
						<div className="relative">
							<button
								onClick={() => setIsProfileOpen(!isProfileOpen)}
								className="flex h-8 w-8 items-center justify-center rounded-full bg-black text-[12px] font-bold text-white hover:bg-gray-800 dark:bg-white dark:text-black dark:hover:bg-gray-100 transition-colors"
							>
								{user?.email?.[0].toUpperCase()}
							</button>

							{isProfileOpen && (
								<>
									<div className="fixed inset-0 z-10" onClick={() => setIsProfileOpen(false)} />
									<div className="absolute right-0 top-full mt-2 z-20 w-56 origin-top-right animate-in overflow-hidden rounded-xl border border-gray-200 bg-white shadow-lg fade-in zoom-in duration-200 dark:border-white/10 dark:bg-[#111]">
										<div className="border-b border-gray-100 px-4 py-3 dark:border-white/10">
											<p className="text-[11px] text-gray-400 dark:text-white/40">Signed in as</p>
											<p className="truncate text-[13px] font-semibold text-gray-900 dark:text-white">
												{getUsernameFromEmail(user?.email)}
											</p>
											<span className="mt-1 inline-block rounded-full border border-gray-300 bg-gray-100 px-2 py-0.5 text-[10px] font-semibold text-gray-700 dark:border-white/15 dark:bg-white/8 dark:text-white/70">
												{planLabel}
											</span>
										</div>
										<div className="p-1.5">
											<button
												onClick={() => {
													profileFormik.resetForm();
													setIsEditProfileOpen(true);
													setIsProfileOpen(false);
												}}
												className="flex w-full items-center gap-2.5 rounded-lg px-3 py-2 text-left text-[13px] font-medium text-gray-700 hover:bg-gray-100 dark:text-white/70 dark:hover:bg-white/8 dark:hover:text-white transition-colors"
											>
												Update Profile
											</button>
											<button
												onClick={() => {
													logout();
													setIsProfileOpen(false);
												}}
												className="flex w-full items-center gap-2.5 rounded-lg px-3 py-2 text-left text-[13px] font-medium text-gray-700 hover:bg-gray-100 dark:text-white/70 dark:hover:bg-white/8 dark:hover:text-white transition-colors"
											>
												<LogOutIcon className="h-4 w-4 text-gray-400 dark:text-white/35" />
												Log out
											</button>
										</div>
									</div>
								</>
							)}
						</div>
					</div>
				</header>

				{/* ── Mobile top bar ── */}
				<div className="flex shrink-0 items-center gap-3 border-b border-gray-200 bg-white px-4 py-3 md:hidden dark:border-white/10 dark:bg-black">
					<button
						onClick={() => setIsMobileOpen(true)}
						className="rounded-lg p-1.5 text-gray-700 hover:bg-gray-100 dark:text-white dark:hover:bg-white/10"
					>
						<Menu className="h-5 w-5" />
					</button>
					<Link href="/">
						<Image src={NavLogo} alt="Witzo" width={80} height={28} />
					</Link>
				</div>

				<main className="flex-1 overflow-y-auto">{children}</main>
			</div>

			{profileCompletionModal}
			{editProfileModal}
		</div>
	);
}

export default function DashboardLayoutClient({ children }: { children: React.ReactNode }) {
	return (
		<DashboardThemeProvider>
			<DashboardProvider>
				<DashboardLayoutInner>{children}</DashboardLayoutInner>
			</DashboardProvider>
		</DashboardThemeProvider>
	);
}
