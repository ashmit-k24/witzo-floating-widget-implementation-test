"use client";

import { useAuth } from "@/providers/AuthProvider";
import { redirect } from "next/navigation";

export default function Dashboard() {
	const { user, isLoading } = useAuth();

	if (isLoading) {
		return (
			<div className="flex items-center justify-center min-h-screen">
				<div className="animate-spin rounded-full h-12 w-12 border-t-2 border-b-2 border-primary"></div>
			</div>
		);
	}

	if (!user) {
		redirect("/");
	}

	return <div className="flex items-center justify-center min-h-screen bg-[#313030] text-white">Dashboard</div>;
}
