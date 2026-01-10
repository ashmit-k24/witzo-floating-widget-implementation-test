"use client";

import DashboardFlow from "@/components/Organisms/Dashboard/DashboardFlow";
import { useAuth } from "@/providers/AuthProvider";
import { redirect } from "next/navigation";

export default function Dashboard() {
	const { user, isLoading } = useAuth();

	if (isLoading) {
		return (
			<div className="flex items-center justify-center min-h-screen">
				<div className="animate-spin rounded-full h-12 w-12 border-t-2 border-b-2 border-blue-600"></div>
			</div>
		);
	}

	if (!user) {
		redirect("/");
	}

	return (
		<div className="min-h-screen">
			<DashboardFlow />
		</div>
	);
}
