"use client";

import React from "react";
import HelpSidebar from "./HelpSidebar";
import Navbar from "../Navbar/Navbar";

export default function HelpLayout({ children }: { children: React.ReactNode }) {
	return (
		<div className="flex h-screen bg-white selection:bg-gray-900 selection:text-white">
			<HelpSidebar />
			<main className="flex-1 overflow-y-auto bg-white">
				<div className="help-content-rendered mx-auto px-12 py-12">{children}</div>
			</main>
		</div>
	);
}
