"use client";

import { createContext, useContext, useEffect, useMemo, useState } from "react";

type DashboardTheme = "light" | "dark";

interface DashboardThemeContextValue {
	theme: DashboardTheme;
	isDarkMode: boolean;
	setTheme: (theme: DashboardTheme) => void;
	toggleTheme: () => void;
}

const DashboardThemeContext = createContext<DashboardThemeContextValue | null>(null);

export function DashboardThemeProvider({ children }: { children: React.ReactNode }) {
	const [theme, setThemeState] = useState<DashboardTheme>("dark");

	useEffect(() => {
		const savedTheme = window.localStorage.getItem("dashboard-theme");
		if (savedTheme === "light" || savedTheme === "dark") {
			setThemeState(savedTheme);
			return;
		}

		setThemeState(window.matchMedia("(prefers-color-scheme: dark)").matches ? "dark" : "light");
	}, []);

	useEffect(() => {
		document.documentElement.classList.toggle("dark", theme === "dark");
		window.localStorage.setItem("dashboard-theme", theme);
	}, [theme]);

	const value = useMemo<DashboardThemeContextValue>(
		() => ({
			theme,
			isDarkMode: theme === "dark",
			setTheme: setThemeState,
			toggleTheme: () => setThemeState((currentTheme) => (currentTheme === "dark" ? "light" : "dark")),
		}),
		[theme],
	);

	return <DashboardThemeContext.Provider value={value}>{children}</DashboardThemeContext.Provider>;
}

export function useDashboardTheme() {
	const context = useContext(DashboardThemeContext);

	if (!context) {
		throw new Error("useDashboardTheme must be used within a DashboardThemeProvider");
	}

	return context;
}
