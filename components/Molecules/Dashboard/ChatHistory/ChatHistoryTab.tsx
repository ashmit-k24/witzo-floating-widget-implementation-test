"use client";

import SidebarToggle from "@/components/Organisms/Dashboard/SidebarToggle";
import { IMAGE_URLS } from "@/constants/images.constants";
import { useAuth } from "@/providers/AuthProvider";
import { useChatSession, useChatSessions } from "@/providers/chatHistory";
import { motion } from "framer-motion";
import {
	ArrowDownToLine,
	ChevronRight,
	CircleArrowUp,
	Clock3,
	Globe,
	Loader2,
	Lock,
	Mail,
	MessageSquare,
	Search,
} from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { useSearchParams } from "next/navigation";
import { useEffect, useMemo, useState } from "react";

function escapeHtml(value: string) {
	return value.replace(/[&<>"']/g, (char) => {
		switch (char) {
			case "&":
				return "&amp;";
			case "<":
				return "&lt;";
			case ">":
				return "&gt;";
			case '"':
				return "&quot;";
			case "'":
				return "&#039;";
			default:
				return char;
		}
	});
}

function sanitizeUrl(value: string) {
	return /^(https?:|mailto:|tel:)/i.test(value) ? value : "#";
}

function renderChatMarkdown(text: string) {
	const escaped = escapeHtml(text || "")
		.replace(/\*\*(.*?)\*\*/g, "<strong>$1</strong>")
		.replace(/\[([^\]]+)\]\(([^)]+)\)/g, (_match, label, href) => {
			return `<a href="${sanitizeUrl(href)}" target="_blank" rel="noopener noreferrer">${label}</a>`;
		});

	return escaped
		.replace(/\r\n/g, "\n")
		.split(/\n\s*\n/)
		.map((block) => block.trim())
		.filter(Boolean)
		.map((block) => {
			const lines = block
				.split("\n")
				.map((line) => line.trim())
				.filter(Boolean);

			if (lines.length > 0 && lines.every((line) => /^[-*]\s+/.test(line))) {
				return `<ul class="list-disc pl-5 space-y-1">${lines
					.map((line) => `<li>${line.replace(/^[-*]\s+/, "")}</li>`)
					.join("")}</ul>`;
			}

			if (lines.length > 0 && lines.every((line) => /^\d+\.\s+/.test(line))) {
				return `<ol class="list-decimal pl-5 space-y-1">${lines
					.map((line) => `<li>${line.replace(/^\d+\.\s+/, "")}</li>`)
					.join("")}</ol>`;
			}

			return `<p>${lines.join("<br />")}</p>`;
		})
		.join("");
}

function formatDate(value: string) {
	const date = new Date(value);
	if (Number.isNaN(date.getTime())) {
		return "-";
	}
	return date.toLocaleString("en-US", {
		month: "short",
		day: "numeric",
		hour: "2-digit",
		minute: "2-digit",
	});
}

function formatSessionId(sessionId: string) {
	return sessionId.length > 20 ? `${sessionId.slice(0, 8)}...${sessionId.slice(-8)}` : sessionId;
}

function calculateDuration(start?: string, end?: string) {
	if (!start || !end) return "-"; // Mock fallback
	const startTime = new Date(start).getTime();
	const endTime = new Date(end).getTime();
	if (Number.isNaN(startTime) || Number.isNaN(endTime)) return "-";

	const diffMs = Math.abs(endTime - startTime);
	const totalSeconds = Math.floor(diffMs / 1000);

	const days = Math.floor(totalSeconds / 86400);
	const hours = Math.floor((totalSeconds % 86400) / 3600);
	const mins = Math.floor((totalSeconds % 3600) / 60);
	const secs = totalSeconds % 60;

	const parts = [];
	if (days > 0) parts.push(`${days}d`);
	if (hours > 0) parts.push(`${hours}h`);
	if (mins > 0 || (days === 0 && hours === 0)) parts.push(`${mins}m`);
	if (days === 0 && hours === 0) parts.push(`${secs}s`);

	return parts.join(" ");
}

export default function ChatHistoryTab() {
	const { user } = useAuth();
	const searchParams = useSearchParams();
	const querySessionId = searchParams.get("sessionId");
	const queryEmail = searchParams.get("email");
	const [selectedSessionId, setSelectedSessionId] = useState<string>(querySessionId || "");
	const [search, setSearch] = useState("");
	const { data, isLoading: isListLoading, error: listError } = useChatSessions();
	const {
		data: selectedSession,
		isLoading: isSessionLoading,
		error: sessionError,
	} = useChatSession(selectedSessionId, Boolean(selectedSessionId));

	const sessions = useMemo(() => data?.sessions || [], [data]);
	const planType = data?.meta?.planType || "free";
	// Default to 3 sessions as per user requirement
	const maxVisible = data?.meta?.maxVisibleSessions ?? 3;

	const filteredSessions = useMemo(() => {
		const query = search.trim().toLowerCase();
		if (!query) return sessions;
		return sessions.filter(
			(session) =>
				session.sessionId.toLowerCase().includes(query) || (session.lastMessage || "").toLowerCase().includes(query),
		);
	}, [sessions, search]);

	const isCurrentSessionLocked = useMemo(() => {
		if (planType !== "free") return false;
		const index = filteredSessions.findIndex((s) => s.sessionId === selectedSessionId);
		return index >= maxVisible;
	}, [filteredSessions, selectedSessionId, planType, maxVisible]);

	// Handle initial selection and URL param/email fallback logic
	useEffect(() => {
		// 1. If we have a query sessionId and it's different from the current, update it
		if (querySessionId && selectedSessionId !== querySessionId) {
			setSelectedSessionId(querySessionId);
		}
		// 2. If ID-based load fails or session not found in list, and we have an email fallback
		else if (queryEmail && sessions.length > 0) {
			// If we tried querySessionId and it failed OR if it's not in the list, try email
			const isInList = sessions.some((s) => s.sessionId === selectedSessionId);
			if (!isInList || sessionError) {
				const match = sessions.find((s) => s.customerEmail === queryEmail);
				if (match && match.sessionId !== selectedSessionId) {
					setSelectedSessionId(match.sessionId);
				}
			}
		}
		// 3. Last fallback: select the first available session if nothing is selected or matched
		else if (!selectedSessionId && filteredSessions.length > 0 && !querySessionId && !queryEmail) {
			setSelectedSessionId(filteredSessions[0].sessionId);
		}
	}, [filteredSessions, querySessionId, queryEmail, selectedSessionId, sessionError, sessions]);

	const handleDownloadChat = () => {
		if (!selectedSession?.messages?.length) return;

		const chatContent = [
			`Session ID: ${selectedSessionId}`,
			`Date: ${selectedSession.createdAt ? formatDate(selectedSession.createdAt) : "-"}`,
			`Duration: ${calculateDuration(selectedSession.createdAt, selectedSession.updatedAt)}`,
			"\n--- Chat History ---\n",
			...selectedSession.messages.map((msg) => {
				const role = msg.role === "user" ? "User" : "Witzo AI";
				return `[${role}]:\n${msg.content}\n`;
			}),
		].join("\n");

		const blob = new Blob([chatContent], { type: "text/plain;charset=utf-8" });
		const url = URL.createObjectURL(blob);
		const link = document.createElement("a");
		link.href = url;
		link.download = `chat-${selectedSessionId}.txt`;
		document.body.appendChild(link);
		link.click();
		document.body.removeChild(link);
		URL.revokeObjectURL(url);
	};

	if (listError) {
		return (
			<div className="p-10 text-center">
				<div className="inline-flex items-center gap-2 px-4 py-2 rounded-lg bg-red-500/10 border border-red-500/20 text-red-500">
					Failed to load chat history.
				</div>
			</div>
		);
	}

	return (
		<div className="flex flex-col h-[90vh] bg-white dark:bg-[#050505] ">
			<div className="flex justify-start gap-4 p-3 overflow-hidden! bg-white dark:bg-[#0A0A0A]  dark:border-[#2A2A2A] rounded-[5px]">
				<div className="flex-1 max-w-[350px] 2xl:max-w-[450px] overflow-x-scroll xl:overflow-x-hidden flex flex-col justify-start border-r dark:border-[#2A2A2A]">
					<div className="px-3 mb-5">
						<div className="flex items-center gap-4 py-3">
							<div>
								<h2 className="font-normal! text-[24px] 2xl:text-[28px] tracking-tight">Chat History</h2>
								<p className="text-sm mb-0! pt-2 text-[#202224] dark:text-white/60">View recent sessions and details</p>
							</div>
						</div>

						{isListLoading ? (
							<div className="flex items-center justify-center py-10">
								<Loader2 className="h-6 w-6 animate-spin text-[#A960FF]" />
							</div>
						) : (
							<>
								<div className="flex items-center justify-between gap-4 mb-4 pb-4 border-b dark:border-[#2A2A2A]">
									<div className="flex items-center gap-2 px-3 py-1.5 rounded-full bg-[#A960FF15] border border-[#A960FF30] text-[#A960FF] text-xs font-medium">
										<div className="w-1.5 h-1.5 rounded-full bg-[#A960FF] animate-pulse" />
										{planType.charAt(0).toUpperCase() + planType.slice(1)} Plan
									</div>
									<div className="text-sm dark:text-white/60 flex items-center gap-1.5">
										<Clock3 size={14} />
										Latest {sessions.length}
									</div>
								</div>

								<div className="">
									<h3 className="text-base font-medium mb-2">Search</h3>
									<div className="relative group">
										<Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-[#202224] dark:text-white/60" />
										<input
											type="text"
											placeholder="Search sessions..."
											value={search}
											onChange={(e) => setSearch(e.target.value)}
											className="w-full dark:bg-[#121212] bg-white border dark:border-[#484848] border-[#E5E7EB] rounded-[5px] py-2.5 pl-10 pr-4 text-sm focus:outline-none focus:border-[#A960FF30] transition-all"
										/>
									</div>
								</div>
							</>
						)}
					</div>

					<div className="flex-1 px-3 space-y-1">
						<div className=" mb-2 flex items-center justify-between">
							<span className="text-xs font-medium text-[#202224] dark:text-white uppercase tracking-wider">
								Chats ({filteredSessions.length})
							</span>
						</div>

						{filteredSessions.map((session, index) => {
							const isLocked = planType === "free" && index >= maxVisible;
							return (
								<button
									key={session.sessionId}
									onClick={() => setSelectedSessionId(session.sessionId)}
									className={`w-full flex items-center justify-between p-2.5 2xl:p-3.5 rounded-[5px] transition-all duration-200 group relative ${
										selectedSessionId === session.sessionId
											? "border border-[#FB9C874F] bg-white/5"
											: "border border-transparent hover:bg-white/5 hover:border-[#FB9C874F]"
									} ${isLocked ? "opacity-60 grayscale-[0.5]" : ""}`}
								>
									<div className={`flex flex-col items-start text-left truncate ${isLocked ? "blur-[1.5px]" : ""}`}>
										<span
											className={`text-xs 2xl:text-sm ${selectedSessionId === session.sessionId ? "dark:text-white font-medium" : "text-[#202224] dark:text-white/60"}`}
										>
											{formatSessionId(session.sessionId)}
										</span>
									</div>
									<div className="flex flex-col items-end gap-2">
										{isLocked ? (
											<Lock size={14} className="text-[#A960FF]/60" />
										) : (
											<ChevronRight
												size={16}
												className={`transition-transform duration-200 ${selectedSessionId === session.sessionId ? "dark:text-white translate-x-0.5" : "text-[#202224] dark:text-white/60"}`}
											/>
										)}
									</div>
									{isLocked && (
										<div className="absolute inset-0 bg-transparent z-10" title="Upgrade to unlock this chat" />
									)}
								</button>
							);
						})}

						{filteredSessions.length === 0 && (
							<div className="py-20 text-center">
								<p className="text-sm text-white/20">No sessions found</p>
							</div>
						)}

						{planType === "free" && (
							<div className="relative space-y-1 px-3.5">
								<button className="w-full flex items-center justify-between p-3.5 rounded-[5px] transition-all duration-200 group  border dark:border-[#2B2B2B]">
									<div className="flex flex-col text-sm items-start text-left truncate dark:text-white/60">
										6e8b69ac...e17a22f4
									</div>
									<div className="flex flex-col items-end gap-2">
										<ChevronRight size={16} className="transition-transform duration-200" />
									</div>
								</button>
								<button className="w-full flex items-center justify-between p-3.5 rounded-[5px] transition-all duration-200 group  border dark:border-[#2B2B2B]">
									<div className="flex flex-col text-sm items-start text-left truncate dark:text-white/60">
										6e8b69ac...e17a22f4
									</div>
									<div className="flex flex-col items-end gap-2">
										<ChevronRight size={16} className="transition-transform duration-200" />
									</div>
								</button>
								<div className="absolute inset-0 dark:bg-[#0A0A0A]/40 backdrop-blur-[1px] dark:backdrop-blur-[1px] flex items-center justify-center z-20 rounded-[5px] px-10">
									<Link
										href="/dashboard/subscription"
										className="relative p-px w-full block overflow-hidden rounded-[5px] bg-[linear-gradient(242.44deg,rgba(107,12,222,0.8)_7.02%,rgba(247,73,69,0.8)_87.34%)] group transition-all hover:opacity-90"
									>
										<div className="relative text-center z-10 bg-[#121212] rounded-lg px-2 py-3">
											<h3 className="text-white flex items-center justify-center gap-2 text-xs 2xl:text-sm">
												<CircleArrowUp strokeWidth={1} size={18} />
												Upgrade Plan to Unlock More Chats
											</h3>
										</div>
									</Link>
								</div>
							</div>
						)}
					</div>
				</div>

				{/* Middle Section: Chat View */}
				<div className="flex-1 flex flex-col bg-white border dark:bg-[#121212]">
					<div className="px-4 py-3 border-b border-white/5 flex items-center justify-between bg-[#121212] dark:bg-[#121212]/80 backdrop-blur-md sticky top-0 z-10">
						<div className="">
							<h2 className="text-xl text-white dark:text-white font-medium mb-1">Session</h2>
							<p className="text-xs text-white dark:text-white/60">{selectedSessionId}</p>
							<div className="flex justify-between items-center w-[300px] pb-2">
								<div className="w-[50%]">
									<span className="text-white flex items-center whitespace-nowrap gap-2 dark:text-white/60 text-sm font-medium">
										{selectedSession?.messages?.length || 0} messages
									</span>
								</div>
								<div className="w-[50%]">
									<span className="text-white flex items-center gap-2 dark:text-white/60 text-sm">
										<b>Duration:</b> {calculateDuration(selectedSession?.createdAt, selectedSession?.updatedAt)}
									</span>
								</div>
							</div>
						</div>
						<div className="flex flex-col items-center gap-1">
							<button
								onClick={handleDownloadChat}
								className="flex items-center justify-center gap-2 px-4 py-2 text-xs font-medium text-purple-700 hover:bg-white border border-[#A960FF30] cursor-pointer transition-all rounded-full dark:bg-[#A960FF15] dark:border-[#A960FF30] dark:text-[#A960FF] dark:hover:bg-[#A960FF25] group shadow-sm"
								title="Download Chat"
							>
								<ArrowDownToLine size={14} className="" />
								Export Chat
							</button>
							<div className="flex items-center gap-2 border border-green-500/30 bg-green-500/10 px-3 py-2 rounded-full shadow-sm">
								<div className="h-1.5 w-1.5 rounded-full bg-green-500 animate-pulse shadow-[0_0_5px_rgba(34,197,94,0.6)]" />
								<span className="text-xs text-green-600 dark:text-green-400 font-medium">Active Session</span>
							</div>
						</div>
					</div>

					<div className="flex-1 p-6 space-y-6 overflow-y-auto custom-scrollbar relative">
						{sessionError ? (
							<div className="h-full flex flex-col items-center justify-center space-y-4">
								<div className="p-4 bg-red-500/10 border border-red-500/20 text-red-500 rounded-lg text-sm max-w-sm text-center">
									<p className="font-medium mb-1">Failed to load conversation</p>
									<p className="opacity-70 text-xs">
										The chat record for ID {selectedSessionId} could not be retrieved.
									</p>
								</div>
							</div>
						) : isSessionLoading ? (
							<div className="h-full flex flex-col items-center justify-center space-y-4">
								<div className="w-10 h-10 rounded-full border-2 border-[#A960FF30] border-t-[#A960FF] animate-spin" />
								<p className="text-sm text-white/40">Loading conversation...</p>
							</div>
						) : selectedSession?.messages?.length ? (
							<div
								className={`max-w-4xl mx-auto space-y-6 ${isCurrentSessionLocked ? "opacity-20 pointer-events-none" : ""}`}
							>
								{selectedSession.messages.map((message, index) => {
									const isUser = message.role === "user";
									return (
										<motion.div
											initial={{ opacity: 0, y: 10 }}
											animate={{ opacity: 1, y: 0 }}
											transition={{ delay: index * 0.05 }}
											key={index}
											className={`flex ${isUser ? "justify-end" : "justify-start"} items-start gap-3`}
										>
											{!isUser && (
												<div className="w-8 h-8 rounded-full flex shrink-0">
													<Image
														src={IMAGE_URLS.DASHBOARD_LOGO}
														alt="Witzo"
														width={24}
														height={24}
														className="h-full w-full object-contain"
													/>
												</div>
											)}
											<div
												className={`max-w-[80%] chat-message px-4 py-3 text-sm leading-relaxed whitespace-pre-wrap ${
													isUser
														? "bg-[#212121] dark:bg-white mb-0! text-white dark:text-black rounded-[12px] rounded-tr-none wrap-break-word"
														: "bg-[#F5F5F7] dark:bg-[#212121] wrap-break-word dark:text-white rounded-[12px] rounded-tl-none"
												}`}
											>
												<div
													className="space-y-2 [&_a]:text-[#A960FF] [&_a]:underline [&_p]:m-0"
													dangerouslySetInnerHTML={{
														__html: renderChatMarkdown(message.content),
													}}
												/>
											</div>
										</motion.div>
									);
								})}
							</div>
						) : (
							<div className="h-full flex flex-col items-center justify-center opacity-20">
								<MessageSquare size={48} className="mb-4" />
								<p>No messages in this session</p>
							</div>
						)}
					</div>
				</div>

				{/* Right Sidebar: Details */}
				{/* <div className="flex-1 max-w-[317px] bg-[#F3F4F8] dark:bg-[#121212] flex flex-col p-3 space-y-3">
					<div className="space-y-4">
						<div className="bg-white dark:bg-[#212121] rounded-[5px] p-4 space-y-4">
							<div className="flex flex-col items-start">
								<h4 className="font-medium dark:text-white mb-2">
									{selectedSession?.customerName || user?.fullName || "Anonymous User"}
								</h4>
								<p className="text-xs dark:text-white/60">Chatting</p>
							</div>
							<div className="space-y-3">
								<div className="flex items-center gap-3 text-sm text-[#212121] dark:text-white/60">
									<div className="w-8 h-8 rounded-lg bg-VariantBlack dark:bg-white/5 flex items-center justify-center text-white dark:text-white/40">
										<Mail size={14} />
									</div>
									<span className="truncate">{selectedSession?.customerEmail || user?.email || "No Email"}</span>
								</div>
								<div className="flex items-center gap-3 text-sm text-[#212121] dark:text-white/60">
									<div className="w-8 h-8 rounded-lg bg-VariantBlack dark:bg-white/5 flex items-center justify-center text-white dark:text-white/40">
										<Globe size={14} />
									</div>
									<span>{selectedSession?.location || user?.country || "No Location Found"}</span>
								</div>
							</div>
						</div>
					</div>

					<div className="space-y-4">
						<div className="bg-white dark:bg-[#212121] rounded-[5px] p-4 space-y-4">
							<h3 className="text-sm font-medium text-[#212121] dark:text-white/92 tracking-wider">Chat Info</h3>
							<div className="flex justify-start items-center gap-3 text-sm">
								<span className="text-[#212121] dark:text-white">Session ID:</span>
								<span className="text-[12px] text-[#212121] dark:text-white/60">
									{selectedSessionId.slice(0, 23)}...
								</span>
							</div>
							<div className="flex justify-start items-center gap-3 text-sm">
								<span className="text-[#212121] dark:text-white">Messages:</span>
								<span className="text-[#212121] dark:text-white/60 text-[12px] font-medium">
									{selectedSession?.messages?.length || 0} messages
								</span>
							</div>
							<div className="flex justify-start items-center gap-3 text-sm">
								<span className="text-[#212121] dark:text-white">Duration:</span>
								<span className="text-[#212121] dark:text-white/60 text-[12px]">
									{calculateDuration(selectedSession?.createdAt, selectedSession?.updatedAt)}
								</span>
							</div>
						</div>
					</div>
				</div> */}
			</div>
		</div>
	);
}
