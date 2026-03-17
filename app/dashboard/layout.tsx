import DashboardLayoutClient from "./dashboard-layout-client";
import { cookies } from "next/headers";
import { redirect } from "next/navigation";

async function isDashboardUserAuthenticated(): Promise<boolean> {
	const backendBase = process.env.BACKEND_V1_API_ENDPOINT;
	if (!backendBase) {
		return false;
	}

	const cookieStore = await cookies();
	const hasAuthCookies =
		Boolean(cookieStore.get("access_token")?.value) || Boolean(cookieStore.get("refresh_token")?.value);

	if (!hasAuthCookies) {
		return false;
	}

	const cookieHeader = cookieStore
		.getAll()
		.map((entry) => `${entry.name}=${entry.value}`)
		.join("; ");

	try {
		const response = await fetch(`${backendBase}/auth/me`, {
			method: "GET",
			headers: {
				accept: "application/json",
				cookie: cookieHeader,
			},
			cache: "no-store",
		});

		return response.ok;
	} catch {
		return false;
	}
}

export default async function DashboardLayout({
	children,
}: Readonly<{
	children: React.ReactNode;
}>) {
	const isAuthenticated = await isDashboardUserAuthenticated();

	if (!isAuthenticated) {
		redirect("/login");
	}

	return <DashboardLayoutClient>{children}</DashboardLayoutClient>;
}
