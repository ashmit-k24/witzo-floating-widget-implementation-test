"use client";

import ChatHistoryTab from "@/components/Molecules/Dashboard/ChatHistory/ChatHistoryTab";

export default function ChatHistoryPage() {
	return (
		<div className="space-y-6 min-h-[calc(100vh-108px)]">
			<div className="">
				<ChatHistoryTab />
			</div>
		</div>
	);
}
