"use client";

import { Button } from "@/components/ui/button";
import { Dialog, DialogContent, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import { useChatSession, useChatSessions } from "@/providers/chatHistory";
import { Clock3, Loader2, MessageSquare } from "lucide-react";
import { useState } from "react";

function formatDate(value: string) {
	const date = new Date(value);
	if (Number.isNaN(date.getTime())) {
		return "-";
	}
	return date.toLocaleString();
}

function formatSessionId(sessionId: string) {
	return sessionId.length > 12 ? `${sessionId.slice(0, 12)}...` : sessionId;
}

export default function ChatHistoryTab() {
	const [selectedSessionId, setSelectedSessionId] = useState<string>("");
	const [isModalOpen, setIsModalOpen] = useState(false);
	const { data, isLoading, error } = useChatSessions();
	const { data: selectedSession, isLoading: isSessionLoading } = useChatSession(
		selectedSessionId,
		isModalOpen && Boolean(selectedSessionId),
	);

	if (isLoading) {
		return (
			<div className="w-full min-h-[240px] flex items-center justify-center">
				<Loader2 className="h-8 w-8 animate-spin text-blue-600" />
			</div>
		);
	}

	if (error) {
		return (
			<div className="rounded-xl border border-red-100 bg-red-50 p-4 text-sm text-red-700">
				Failed to load chat history.
			</div>
		);
	}

	const sessions = data?.sessions || [];
	const planType = data?.meta?.planType || "free";
	const maxVisible = data?.meta?.maxVisibleSessions || 4;

	return (
		<div className="space-y-4">
			<div className="rounded-2xl border border-gray-200 bg-white p-4 shadow-sm">
				<div className="flex items-center justify-between gap-3">
					<div className="flex items-center gap-2">
						<MessageSquare className="h-4 w-4 text-blue-600" />
						<h2 className="text-base font-semibold text-gray-900">Recent Chat Sessions</h2>
					</div>
					<span className="rounded-full bg-gray-100 px-3 py-1 text-xs font-medium text-gray-700">
						{planType} plan: last {maxVisible}
					</span>
				</div>
				<div className="mt-2 flex items-center gap-2 text-xs text-gray-500">
					<Clock3 className="h-3.5 w-3.5" />
					Showing the latest {sessions.length} session(s)
				</div>
			</div>

			{sessions.length === 0 ? (
				<div className="rounded-2xl border border-gray-200 bg-white p-8 text-center">
					<p className="text-sm text-gray-600">No chat history found yet.</p>
				</div>
			) : (
				<div className="space-y-2">
					{sessions.map((session) => (
						<div key={session.sessionId} className="rounded-xl border border-gray-200 bg-white p-4 shadow-sm">
							<div className="flex items-center justify-between gap-3">
								<div className="min-w-0">
									<p className="text-sm font-semibold text-gray-900">Session: {formatSessionId(session.sessionId)}</p>
									<p className="mt-1 text-xs text-gray-500">{formatDate(session.updatedAt)}</p>
								</div>
								<Button
									size="sm"
									onClick={() => {
										setSelectedSessionId(session.sessionId);
										setIsModalOpen(true);
									}}
								>
									View Chat
								</Button>
							</div>
						</div>
					))}
				</div>
			)}

			<Dialog
				open={isModalOpen}
				onOpenChange={(open) => {
					setIsModalOpen(open);
					if (!open) {
						setSelectedSessionId("");
					}
				}}
			>
				<DialogContent className="sm:max-w-3xl max-h-[85vh] p-0 overflow-hidden">
					<DialogHeader className="border-b border-gray-200 p-4">
						<DialogTitle className="text-base">Session {formatSessionId(selectedSessionId)}</DialogTitle>
					</DialogHeader>

					<div className="p-4 space-y-3 overflow-y-auto max-h-[70vh] bg-[#F8FAFC]">
						{isSessionLoading ? (
							<div className="py-10 flex items-center justify-center text-sm text-gray-600">
								<Loader2 className="h-5 w-5 animate-spin mr-2" />
								Loading chat...
							</div>
						) : selectedSession?.messages?.length ? (
							selectedSession.messages.map((message, index) => {
								const isUser = message.role === "user";
								return (
									<div
										key={`${selectedSessionId}-${index}`}
										className={`flex ${isUser ? "justify-end" : "justify-start"}`}
									>
										<div
											className={`max-w-[80%] rounded-2xl px-4 py-3 text-sm whitespace-pre-wrap ${
												isUser
													? "bg-blue-600 text-white rounded-br-md"
													: "bg-white text-gray-900 border border-gray-200 rounded-bl-md"
											}`}
										>
											{message.content}
										</div>
									</div>
								);
							})
						) : (
							<p className="text-sm text-gray-500 text-center py-10">No messages in this session.</p>
						)}
					</div>
				</DialogContent>
			</Dialog>
		</div>
	);
}
