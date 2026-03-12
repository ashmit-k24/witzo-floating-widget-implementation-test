"use client";

import DashboardSidebar from "@/components/Organisms/Dashboard/DashboardSidebar";
import { Input } from "@/components/ui/input";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { frontendAxios } from "@/config/axios";
import { DashboardProvider, useDashboard } from "@/providers/DashboardContext";
import { DashboardThemeProvider } from "@/providers/DashboardThemeProvider";
import { useAuth } from "@/providers/AuthProvider";
import { ProfileFormValues, profileValidationSchema } from "@/validations/profile.validation";
import axios from "axios";
import { useFormik } from "formik";
import { Menu } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import NavLogo from "@/public/assets/witzo-logo.svg";
import { useEffect, useMemo } from "react";
import { usePathname, useRouter } from "next/navigation";
import countryList from "react-select-country-list";
import { toast } from "sonner";
import { Button } from "@/components/ui/button";

const profileInputClassName =
	"h-12 rounded-lg border border-[#7D7D89] bg-transparent px-3 text-sm text-white shadow-none placeholder:text-gray-400";
const profileSelectTriggerClassName =
	"h-12 w-full rounded-lg border border-[#7D7D89] bg-transparent px-3 py-6 text-sm text-white shadow-none";
const profileSelectContentClassName = "border border-[#7D7D89] bg-[#161616] text-white z-[9999]";

function DashboardLayoutInner({ children }: { children: React.ReactNode }) {
	const { user, isLoading, updateUser } = useAuth();
	const { showSidebar, setShowSidebar, isMobileOpen, setIsMobileOpen } = useDashboard();
	const pathname = usePathname();
	const router = useRouter();
	const shouldRequireProfileCompletion = Boolean(user?.requiresProfileCompletion) && !user?.profileCompleted;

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
			<div className="dashboard-shell relative min-h-screen bg-gradient-to-br from-gray-50 via-white to-gray-100 dark:from-[#050505] dark:via-[#09090b] dark:to-[#111113]">
				{children}
				{profileCompletionModal}
			</div>
		);
	}

	return (
		<div className="dashboard-shell relative flex h-screen overflow-hidden bg-[#f3f4f8] p-[13px] transition-colors duration-300 dark:bg-[#020202]">
			<DashboardSidebar isOpen={isMobileOpen} onClose={() => setIsMobileOpen(false)} />
			<div className="flex flex-1 flex-col overflow-hidden md:pt-20">
				<div className="flex items-center gap-3 rounded-[22px] border border-black/[0.08] bg-white/90 px-4 py-3 shadow-[0_14px_40px_rgba(17,24,39,0.08)] backdrop-blur-xl md:hidden dark:border-white/10 dark:bg-[#050505]/92">
					<button
						onClick={() => setIsMobileOpen(true)}
						className="rounded-lg p-1.5 text-gray-600 hover:bg-gray-100 dark:text-gray-200 dark:hover:bg-white/[0.08]"
					>
						<Menu className="h-6 w-6" />
					</button>
					<Link href="/">
						<Image src={NavLogo} alt="Witzo" width={90} height={32} />
					</Link>
				</div>
				<main className="flex-1 overflow-y-auto">{children}</main>
			</div>

			{profileCompletionModal}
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
