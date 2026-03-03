"use client";

import { createContext, useContext, useState } from "react";

interface DashboardContextValue {
	showSidebar: boolean;
	setShowSidebar: (show: boolean) => void;
}

const DashboardContext = createContext<DashboardContextValue>({
	showSidebar: true,
	setShowSidebar: () => {},
});

export function DashboardProvider({ children }: { children: React.ReactNode }) {
	const [showSidebar, setShowSidebar] = useState(false);

	return <DashboardContext.Provider value={{ showSidebar, setShowSidebar }}>{children}</DashboardContext.Provider>;
}

export function useDashboard() {
	return useContext(DashboardContext);
}
