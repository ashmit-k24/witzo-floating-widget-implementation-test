"use client";

import SidebarToggle from "@/components/Organisms/Dashboard/SidebarToggle";
import { IMAGE_URLS } from "@/constants/images.constants";
import { useAuth } from "@/providers/AuthProvider";
import { useChatSession, useChatSessions } from "@/providers/chatHistory";
import { motion } from "framer-motion";
import { ChevronRight, CircleArrowUp, Clock3, Globe, Loader2, Lock, Mail, MessageSquare, Search } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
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
	if (!start || !end) return "2m 34s"; // Mock fallback
	const startTime = new Date(start).getTime();
	const endTime = new Date(end).getTime();
	if (Number.isNaN(startTime) || Number.isNaN(endTime)) return "2m 34s";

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
	const [selectedSessionId, setSelectedSessionId] = useState<string>("");
	const [search, setSearch] = useState("");
	const { data, isLoading, error } = useChatSessions();
	const { data: selectedSession, isLoading: isSessionLoading } = useChatSession(
		selectedSessionId,
		Boolean(selectedSessionId),
	);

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

	// Automatically select the first session if none is selected
	useEffect(() => {
		if (filteredSessions.length > 0 && !selectedSessionId) {
			setSelectedSessionId(filteredSessions[0].sessionId);
		}
	}, [filteredSessions, selectedSessionId]);

	if (isLoading) {
		return (
			<div className="w-full min-h-100 flex items-center justify-center bg-[#050505]">
				<Loader2 className="h-8 w-8 animate-spin text-[#A960FF]" />
			</div>
		);
	}

	if (error) {
		return (
			<div className="p-10 text-center">
				<div className="inline-flex items-center gap-2 px-4 py-2 rounded-lg bg-red-500/10 border border-red-500/20 text-red-500">
					Failed to load chat history.
				</div>
			</div>
		);
	}

	return (
		<div className="flex flex-col h-[85.5vh] bg-white dark:bg-[#050505] ">
			<div className="flex justify-start gap-4 p-3 !overflow-hidden bg-white dark:bg-[#0A0A0A]  dark:border-[#2A2A2A] rounded-[5px]">
				{/* Left Sidebar: Session History */}
				<div className="flex-1 max-w-[350px] 2xl:max-w-[400px] overflow-x-scroll xl:overflow-x-hidden flex flex-col justify-start">
					<div className="px-3 mb-5">
						<SidebarToggle />
						<div className="flex items-center gap-4 py-3">
							<div>
								<h2 className="!font-normal text-[24px] 2xl:text-[28px] tracking-tight">Chat History</h2>
								<p className="text-sm !mb-0 pt-2 text-[#202224] dark:text-white/60">
									View recent chat sessions and conversation details
								</p>
							</div>
						</div>
						<div className="flex items-center justify-between gap-4 mb-4 pb-4  border-b  dark:border-[#2A2A2A]">
							<div className="flex items-center gap-2 px-3 py-1.5 rounded-full bg-[#A960FF15] border border-[#A960FF30] text-[#A960FF] text-xs font-medium">
								<div className="w-1.5 h-1.5 rounded-full bg-[#A960FF] animate-pulse" />
								{planType.charAt(0).toUpperCase() + planType.slice(1)} Plan
							</div>
							<div className="text-sm dark:text-white/60 flex items-center gap-1.5">
								<Clock3 size={14} />
								Showing the latest {sessions.length} sessions
							</div>
						</div>
						<div className="">
							<h3 className="text-base font-medium mb-2">Search Sessions</h3>
							<div className="relative group">
								<Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-[#202224] dark:text-white/60 transition-colors" />
								<input
									type="text"
									placeholder="Search sessions..."
									value={search}
									onChange={(e) => setSearch(e.target.value)}
									className="w-full dark:bg-[#121212] bg-white border dark:border-[#484848] border-[#E5E7EB] rounded-[5px] py-2.5 pl-10 pr-4 text-sm focus:outline-none focus:border-[#A960FF30] focus:ring-1 focus:ring-[#A960FF30] transition-all"
								/>
							</div>
						</div>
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
				<div className="flex-1 flex flex-col bg-[#F3F4F8] dark:bg-[#121212]">
					<div className="px-4 pt-4 border-b border-white/5 flex items-center justify-between bg-[#eeeded] dark:bg-[#121212]/80 backdrop-blur-md sticky top-0 z-10">
						<div className="">
							<h2 className="text-xl font-medium mb-1">Session</h2>
							<p className="text-xs text-[#202224] dark:text-white/60">{selectedSessionId}</p>
						</div>
						<div className="flex items-center gap-2 border border-[#A960FF30] px-3 py-1.5 rounded-full">
							<div className="h-2 w-2 rounded-full bg-green-500 animate-pulse" />
							<span className="text-xs text-[#202224] dark:text-white">Active Session</span>
						</div>
					</div>

					<div className="flex-1 p-6 space-y-6 overflow-y-auto custom-scrollbar relative">
						{isSessionLoading ? (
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
												className={`max-w-[80%] px-4 py-3 text-sm leading-relaxed whitespace-pre-wrap ${
													isUser
														? "bg-white dark:bg-[#212121] text-[#202224] dark:text-white rounded-[12px] rounded-tr-none break-words"
														: "bg-transparent  break-words border border-[#282828] dark:text-white rounded-[12px] rounded-tl-none"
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
				<div className="flex-1 max-w-[317px] bg-[#F3F4F8] dark:bg-[#121212] flex flex-col p-3 space-y-3">
					{/* Customer Info */}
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
								{/* <div className="flex items-center gap-3 text-sm text-[#212121] dark:text-white/60">
									<div className="w-8 h-8 rounded-lg bg-VariantBlack dark:bg-white/5 flex items-center justify-center text-white dark:text-white/40">
										<Calendar size={14} />
									</div>
									<span>{selectedSession?.timezone}</span>
								</div> */}
							</div>
						</div>
					</div>

					{/* Chat Info */}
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

					{/* Visit Info */}
					{/* <div className="space-y-4">
						<div className="bg-white dark:bg-[#212121] rounded-[5px] p-5 space-y-4">
							<h3 className="text-sm font-medium text-[#212121] dark:text-white/92 tracking-wider">Visit Info</h3>
							<div className="flex justify-between items-center">
								<span className="text-sm text-[#212121] dark:text-white">Device:</span>
								<div className="flex gap-2 text-[#212121] dark:text-white/60">
									<Smartphone size={16} />
									<Globe size={16} />
								</div>
							</div>
							<div className="flex justify-between items-center">
								<span className="text-sm text-[#212121] dark:text-white">Referring Page:</span>
								<span className="truncate text-xs text-[#212121] dark:text-white/60">
									{selectedSession?.referringPage || "https://witzo.ai/dashboard"}
								</span>
							</div>
							<div className="flex justify-between items-center text-sm">
								<span className="text-[#212121] dark:text-white">Visit Duration:</span>
								<span className="text-[#212121] dark:text-white/60">
									{calculateDuration(selectedSession?.createdAt, selectedSession?.updatedAt)}
								</span>
							</div>
						</div>
					</div> */}
				</div>
			</div>
		</div>
	);
}
