"use client";

import ChatHistoryTab from "@/components/Molecules/Dashboard/ChatHistory/ChatHistoryTab";
import { Suspense } from "react";

export default function ChatHistoryPage() {
	return (
		<div className="space-y-6 min-h-[calc(100vh-108px)]">
			<div className="">
				<Suspense fallback={<div className="flex items-center justify-center min-h-[400px]">Loading...</div>}>
					<ChatHistoryTab />
				</Suspense>
			</div>
		</div>
	);
}
