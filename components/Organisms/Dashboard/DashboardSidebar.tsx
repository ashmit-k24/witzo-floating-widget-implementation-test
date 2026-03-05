"use client";

import { frontendAxios } from "@/config/axios";
import { IMAGE_URLS } from "@/constants/images.constants";
import { cn } from "@/lib/utils";
import { useAuth } from "@/providers/AuthProvider";
import { useDashboard } from "@/providers/DashboardContext";
import { useDashboardTheme } from "@/providers/DashboardThemeProvider";
import { useUsage } from "@/providers/usage";
import { getUsernameFromEmail } from "@/utils/getUsernameFromEmail";
import { ProfileFormValues, profileValidationSchema } from "@/validations/profile.validation";
import axios from "axios";
import { useFormik } from "formik";
import {
	ChevronLeft,
	ChevronRight,
	CreditCard,
	Database,
	House,
	LogOut as LogOutIcon,
	MessageSquareText,
	Moon,
	SlidersHorizontal,
	SunMedium,
	SquareCode,
	Users,
	Webhook,
	ThumbsUp,
	Lightbulb,
} from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useMemo, useState } from "react";
import { toast } from "sonner";

const navItems = [
	{ label: "Overview", href: "/dashboard", icon: <House size={20} strokeWidth={1} /> },
	{ label: "Data Sources", href: "/dashboard/data-sources", icon: <Database size={20} strokeWidth={1} /> },
	{ label: "Chat History", href: "/dashboard/chat-history", icon: <MessageSquareText size={20} strokeWidth={1} /> },
	{ label: "Leads", href: "/dashboard/leads", icon: <Users size={20} strokeWidth={1} /> },
	{ label: "Feedback", href: "/dashboard/feedback", icon: <ThumbsUp size={20} strokeWidth={1} /> },
	{ label: "Subscription", href: "/dashboard/subscription", icon: <CreditCard size={20} strokeWidth={1} /> },
	{ label: "Feedback", href: "/dashboard/feedback", icon: <Lightbulb size={20} strokeWidth={1} /> },
	{ label: "Lead Webhook", href: "/dashboard/lead-webhook", icon: <Webhook size={20} strokeWidth={1} /> },
	{ label: "Customize Widget", href: "/dashboard/customize", icon: <SlidersHorizontal size={20} strokeWidth={1} /> },
	{ label: "Embed Code", href: "/dashboard/embed", icon: <SquareCode size={20} strokeWidth={1} /> },
];

interface DashboardSidebarProps {
	isOpen: boolean;
	onClose: () => void;
}

export default function DashboardSidebar({ isOpen, onClose }: DashboardSidebarProps) {
	const pathname = usePathname();
	const { user, logout, updateUser } = useAuth();
	const { data: usage } = useUsage();
	const { isDarkMode, toggleTheme } = useDashboardTheme();

	const { isCollapsed } = useDashboard();
	const [isProfileOpen, setIsProfileOpen] = useState(false);
	const [isEditProfileOpen, setIsEditProfileOpen] = useState(false);
	const planLabel = usage?.planType === "enterprise" ? "Enterprise" : usage?.planType === "basic" ? "Basic" : "Free";
	const isEnterprisePlan = usage?.planType === "enterprise";
	const remainingLabel = isEnterprisePlan
		? String(usage?.conversationsUsed ?? 0)
		: (usage?.conversationsRemaining ?? "-");
	const limitLabel = isEnterprisePlan ? "Unlimited" : (usage?.conversationsLimit ?? "Custom");
	const resetTimeLabel = usage?.resetDate
		? new Date(usage.resetDate).toLocaleString(undefined, {
				month: "short",
				day: "numeric",
				year: "numeric",
				hour: "numeric",
				minute: "2-digit",
			})
		: "-";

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

	const profileFormik = useFormik<ProfileFormValues>({
		enableReinitialize: true,
		initialValues: initialProfileValues,
		validationSchema: profileValidationSchema,
		onSubmit: async (values, { setSubmitting }) => {
			try {
				const response = await frontendAxios.put("/auth/profile", values);
				if (response.data?.user) {
					updateUser(response.data.user);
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

	const onSaveProfile = async (event: React.FormEvent<HTMLFormElement>) => {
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

	const onOpenProfileEditor = () => {
		profileFormik.resetForm();
		setIsEditProfileOpen(true);
		setIsProfileOpen(false);
	};

	const isActive = (href: string) => {
		if (href === "/dashboard") return pathname === "/dashboard";
		return pathname.startsWith(href);
	};

	return (
		<>
			{/* Mobile overlay */}
			{isOpen && <div className="fixed inset-0 bg-black/50 z-40 md:hidden" onClick={onClose} />}

			{/* Desktop Full-width Header */}
			<header className="fixed left-3 right-3 top-3 z-[40] rounded-[5px] hidden items-center justify-between px-4 py-2  transition-all duration-300 bg-white dark:bg-DashboardBlack md:flex">
				<div className="flex items-center gap-4">
					<div className="flex h-12 w-12 items-center justify-center overflow-hidden rounded-full">
						<Image
							src={IMAGE_URLS.DASHBOARD_LOGO}
							alt="Witzo"
							width={56}
							height={56}
							className="h-full w-full object-cover"
						/>
					</div>
					{user && (
						<div className="flex items-center gap-4">
							<span className="text-[34px] font-light leading-none text-black/70 dark:text-white">/</span>
							<p className="text-[16px] !mb-0 font-medium text-[#171717] dark:text-white">
								{`${getUsernameFromEmail(user.email)}`}
							</p>
							<span className="rounded-[4px] border border-[#df4f73] bg-white px-3 py-0.5 text-[14px] font-normal text-[#171717] shadow-sm dark:border-[#9b2540] dark:bg-[#131313] dark:text-white">
								{planLabel}
							</span>
						</div>
					)}
				</div>

				{/* Header Actions */}
				<div className="relative flex items-center gap-4">
					<button
						type="button"
						aria-label={`Switch to ${isDarkMode ? "light" : "dark"} mode`}
						aria-pressed={isDarkMode}
						onClick={toggleTheme}
						className={cn(
							"relative flex h-9 w-[74px] items-center rounded-full border px-1.5 transition-all duration-300",
							isDarkMode
								? "border-white/[0.12] bg-white/10 shadow-[inset_0_0_0_1px_rgba(255,255,255,0.02)]"
								: "border-black/10 bg-[#f1f1f4] shadow-[inset_0_1px_3px_rgba(15,23,42,0.08)]",
						)}
					>
						<span
							className={cn(
								"absolute top-1/2 h-6 w-6 -translate-y-1/2 rounded-full transition-all duration-300",
								isDarkMode
									? "left-[6px] bg-[#4a4a4f] shadow-[0_4px_14px_rgba(0,0,0,0.3)]"
									: "left-[42px] bg-white shadow-[0_4px_14px_rgba(148,163,184,0.35)]",
							)}
						/>
						<span className="relative z-10 flex w-full items-center justify-between px-1 text-current">
							<Moon className={cn("h-4 w-4 transition-colors", isDarkMode ? "text-white" : "text-[#7c7c86]")} />
							<SunMedium
								className={cn("h-4 w-4 transition-colors", isDarkMode ? "text-[#f5a524]" : "text-[#f59e0b]")}
							/>
						</span>
					</button>

					<div className="relative">
						<button
							onClick={() => setIsProfileOpen(!isProfileOpen)}
							className="flex h-10 w-10 cursor-pointer items-center justify-center rounded-full border border-[#8b3dff] bg-[#efe7ff] text-[16px] font-bold text-[#7c3aed] transition-colors hover:bg-[#e7dbff] dark:bg-[#f3e8ff] dark:text-[#7c3aed]"
						>
							{user?.email?.[0].toUpperCase()}
						</button>

						{isProfileOpen && (
							<>
								<div className="fixed inset-0 z-10" onClick={() => setIsProfileOpen(false)} />
								<div className="absolute right-0 z-20 mt-2 w-64 origin-top-right animate-in overflow-hidden rounded-2xl border border-black/[0.08] bg-white font-nunito shadow-xl fade-in zoom-in duration-200 dark:border-white/10 dark:bg-[#101010]">
									{/* User Info */}
									<div className="flex items-center justify-between border-b border-gray-100 px-4 pt-4 dark:border-white/10">
										<div className="space-y-0">
											<p className="text-sm leading-[1] text-gray-500 dark:text-gray-400">Hello !</p>
											<p className="max-w-[140px] truncate font-bold leading-[1] text-gray-900 dark:text-white">
												{getUsernameFromEmail(user?.email)}
											</p>
										</div>
										<span className="rounded-full border border-dark-purple bg-light-purple px-3 py-1 text-xs font-bold text-purple-900 dark:border-white/10 dark:bg-white/[0.08] dark:text-white">
											{planLabel}
										</span>
									</div>

									{/* Dropdown Items */}
									<div className="p-2">
										<button
											onClick={onOpenProfileEditor}
											className="group flex w-full cursor-pointer items-center gap-3 rounded-xl px-3 py-2.5 text-left text-sm font-semibold text-gray-700 transition-colors hover:bg-gray-50 dark:text-gray-100 dark:hover:bg-white/[0.08]"
										>
											Update Profile
										</button>
										<button
											onClick={() => {
												logout();
												setIsProfileOpen(false);
											}}
											className="group flex w-full cursor-pointer items-center gap-3 rounded-xl px-3 py-2.5 text-left text-sm font-semibold text-gray-700 transition-colors hover:bg-gray-50 dark:text-gray-100 dark:hover:bg-white/[0.08]"
										>
											<LogOutIcon className="h-5 w-5 text-gray-400 group-hover:text-gray-900 dark:text-gray-500 dark:group-hover:text-white" />
											Logout
										</button>
									</div>
								</div>
							</>
						)}
					</div>
				</div>
			</header>

			{/* Sidebar */}
			<aside
				className={cn(
					"fixed top-20 z-[30] flex h-full flex-col bg-transparent transition-all duration-300 dark:border-white/[0.08] dark:bg-transparent",
					// Mobile: slide in/out
					"md:relative md:h-[calc(100%-64px)] md:translate-x-0",
					isOpen ? "translate-x-0" : "-translate-x-full",
					// Desktop: collapsed or expanded
					isCollapsed ? "md:w-[68px]" : "md:w-[260px]",
					"w-[260px]",
				)}
			>
				{/* Navigation */}
				<nav className="flex-1 space-y-1 overflow-y-auto px-3">
					{navItems.map((item) => {
						const active = isActive(item.href);

						return (
							<Link
								key={item.href}
								href={item.href}
								onClick={() => {
									if (window.innerWidth < 768) onClose();
								}}
								className={cn(
									"relative flex items-center gap-4 border-1 border-transparent hover:border-[#222222] rounded-[5px] px-3 py-3 text-[14px] font-regular transition-colors before:absolute before:left-[-12px] before:top-1/2 before:h-12 before:w-1 before:-translate-y-1/2 before:rounded-r-md before:transition-colors",
									active
										? "border bg-white dark:bg-transparent border-gray-300 dark:border-[#222222] dark:text-white"
										: "text-black dark:border hover:border-[#222222] hover:text-[#222222] dark:text-gray-200",
								)}
							>
								{typeof item.icon === "string" ? (
									<Image
										src={item.icon}
										alt={item.label}
										width={16}
										className={`transition-all  duration-300 ${active ? "" : "grayscale-100 brightness-0"}`}
										height={16}
									/>
								) : (
									item.icon
								)}
								{!isCollapsed && <span>{item.label}</span>}
							</Link>
						);
					})}
				</nav>

				<div className="border-t border-gray-200 p-3 dark:border-white/10">
					<div
						className={cn(
							"rounded-xl border border-[#E1BCF9] bg-[#F9F0FF] px-3 py-2 dark:border-white/10 dark:bg-white/[0.06]",
							isCollapsed && "px-2 py-2 text-center",
						)}
					>
						{isCollapsed ? (
							<p className="text-[11px] font-semibold text-purple-800 dark:text-purple-200">{remainingLabel}</p>
						) : (
							<>
								<p className="text-[14px] text-purple-700 dark:text-purple-200">Conversations left</p>
								<p className="text-md font-semibold text-purple-900 dark:text-white">
									{remainingLabel} / {limitLabel}
								</p>
								<p className="mt-1 text-[12px] text-purple-700 dark:text-purple-200">Reset: {resetTimeLabel}</p>
							</>
						)}
					</div>
				</div>
			</aside>

			{isEditProfileOpen ? (
				<div className="fixed inset-0 z-[100] bg-black/55 backdrop-blur-[1px] flex items-center justify-center p-4">
					<div className="w-full max-w-2xl rounded-2xl bg-white shadow-xl border border-gray-200 p-6">
						<div className="flex items-start justify-between gap-4">
							<div>
								<h2 className="text-2xl font-semibold text-gray-900">Update Profile</h2>
								<p className="text-sm text-gray-600 mt-1">You can edit profile details here.</p>
							</div>
							<button
								type="button"
								onClick={() => setIsEditProfileOpen(false)}
								className="text-sm cursor-pointer text-gray-500 hover:text-gray-700"
							>
								Close
							</button>
						</div>

						<form className="mt-5 grid grid-cols-1 md:grid-cols-2 gap-3" onSubmit={onSaveProfile}>
							<div className="space-y-1">
								<input
									className="h-11 w-full px-3 rounded-lg border border-gray-300 bg-gray-100 text-gray-500 cursor-not-allowed"
									value={user?.email || ""}
									disabled
									placeholder="Email"
								/>
							</div>
							<div className="space-y-1">
								<input
									name="full_name"
									className="h-11 w-full px-3 rounded-lg border border-gray-300 outline-none focus:border-blue-500"
									placeholder="Full Name"
									value={profileFormik.values.full_name}
									onChange={profileFormik.handleChange}
									onBlur={profileFormik.handleBlur}
								/>
								{profileFormik.touched.full_name && profileFormik.errors.full_name ? (
									<p className="text-sm text-red-600 !mb-0">{profileFormik.errors.full_name}</p>
								) : null}
							</div>
							<div className="space-y-1">
								<input
									name="company_name"
									className="h-11 w-full px-3 rounded-lg border border-gray-300 outline-none focus:border-blue-500"
									placeholder="Company Name"
									value={profileFormik.values.company_name}
									onChange={profileFormik.handleChange}
									onBlur={profileFormik.handleBlur}
								/>
								{profileFormik.touched.company_name && profileFormik.errors.company_name ? (
									<p className="text-sm text-red-600 !mb-0">{profileFormik.errors.company_name}</p>
								) : null}
							</div>
							<div className="space-y-1">
								<input
									name="phone_number"
									className="h-11 w-full px-3 rounded-lg border border-gray-300 outline-none focus:border-blue-500"
									placeholder="Phone Number"
									value={profileFormik.values.phone_number}
									onChange={profileFormik.handleChange}
									onBlur={profileFormik.handleBlur}
								/>
								{profileFormik.touched.phone_number && profileFormik.errors.phone_number ? (
									<p className="text-sm text-red-600 !mb-0">{profileFormik.errors.phone_number}</p>
								) : null}
							</div>
							<div className="space-y-1">
								<input
									name="country"
									className="h-11 w-full px-3 rounded-lg border border-gray-300 outline-none focus:border-blue-500"
									placeholder="Country"
									value={profileFormik.values.country}
									onChange={profileFormik.handleChange}
									onBlur={profileFormik.handleBlur}
								/>
								{profileFormik.touched.country && profileFormik.errors.country ? (
									<p className="text-sm text-red-600 !mb-0">{profileFormik.errors.country}</p>
								) : null}
							</div>
							<div className="space-y-1">
								<input
									name="job_title"
									className="h-11 w-full px-3 rounded-lg border border-gray-300 outline-none focus:border-blue-500"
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
								<input
									name="industry"
									className="h-11 w-full px-3 rounded-lg border border-gray-300 outline-none focus:border-blue-500"
									placeholder="Industry"
									value={profileFormik.values.industry}
									onChange={profileFormik.handleChange}
									onBlur={profileFormik.handleBlur}
								/>
								{profileFormik.touched.industry && profileFormik.errors.industry ? (
									<p className="text-sm text-red-600 !mb-0">{profileFormik.errors.industry}</p>
								) : null}
							</div>
							<div className="space-y-1 md:col-span-2">
								<input
									name="company_website"
									className="h-11 w-full px-3 rounded-lg border border-gray-300 outline-none focus:border-blue-500"
									placeholder="Company Website"
									value={profileFormik.values.company_website}
									onChange={profileFormik.handleChange}
									onBlur={profileFormik.handleBlur}
								/>
								{profileFormik.touched.company_website && profileFormik.errors.company_website ? (
									<p className="text-sm text-red-600 !mb-0">{profileFormik.errors.company_website}</p>
								) : null}
							</div>
							<div className="md:col-span-2 flex items-center justify-end gap-2">
								<button
									type="button"
									onClick={() => setIsEditProfileOpen(false)}
									className="h-11 px-4 rounded-lg border border-gray-300 text-gray-700 cursor-pointer"
								>
									Cancel
								</button>
								<button
									type="submit"
									disabled={profileFormik.isSubmitting}
									className="h-11 px-4 rounded-lg bg-blue-600 text-white font-semibold disabled:opacity-60 cursor-pointer"
								>
									{profileFormik.isSubmitting ? "Saving..." : "Save"}
								</button>
							</div>
						</form>
					</div>
				</div>
			) : null}
		</>
	);
}
