"use client";

import { createContext, useContext, useState } from "react";

interface DashboardContextValue {
	showSidebar: boolean;
	setShowSidebar: (show: boolean) => void;
	isCollapsed: boolean;
	setIsCollapsed: (collapsed: boolean) => void;
	isMobileOpen: boolean;
	setIsMobileOpen: (open: boolean) => void;
	toggleSidebar: () => void;
}

const DashboardContext = createContext<DashboardContextValue>({
	showSidebar: true,
	setShowSidebar: () => {},
	isCollapsed: false,
	setIsCollapsed: () => {},
	isMobileOpen: false,
	setIsMobileOpen: () => {},
	toggleSidebar: () => {},
});

export function DashboardProvider({ children }: { children: React.ReactNode }) {
	const [showSidebar, setShowSidebar] = useState(false);
	const [isCollapsed, setIsCollapsed] = useState(false);
	const [isMobileOpen, setIsMobileOpen] = useState(false);

	const toggleSidebar = () => {
		if (window.innerWidth < 768) {
			setIsMobileOpen(!isMobileOpen);
		} else {
			setIsCollapsed(!isCollapsed);
		}
	};

	return (
		<DashboardContext.Provider
			value={{
				showSidebar,
				setShowSidebar,
				isCollapsed,
				setIsCollapsed,
				isMobileOpen,
				setIsMobileOpen,
				toggleSidebar,
			}}
		>
			{children}
		</DashboardContext.Provider>
	);
}

export function useDashboard() {
	return useContext(DashboardContext);
}
