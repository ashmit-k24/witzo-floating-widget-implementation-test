"use client";

import ShinyText from "@/components/ShinyText";
import { Dialog, DialogContent, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import { Pagination } from "@/components/ui/pagination";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { useChatSession, useChatSessions } from "@/providers/chatHistory";
import { Clock3, Loader2, MessageSquare, MessageSquareText } from "lucide-react";
import { useEffect, useMemo, useState } from "react";
import { InputGroup, InputGroupAddon, InputGroupInput } from "@/components/ui/input-group";
import SidebarToggle from "@/components/Organisms/Dashboard/SidebarToggle";

function formatDate(value: string) {
	const date = new Date(value);
	if (Number.isNaN(date.getTime())) {
		return "-";
	}
	return date.toLocaleString();
}

function formatSessionId(sessionId: string) {
	return sessionId.length > 50 ? `${sessionId.slice(0, 50)}...` : sessionId;
}

export default function ChatHistoryTab() {
	const [selectedSessionId, setSelectedSessionId] = useState<string>("");
	const [isModalOpen, setIsModalOpen] = useState(false);
	const [search, setSearch] = useState("");
	const [currentPage, setCurrentPage] = useState(1);
	const { data, isLoading, error } = useChatSessions();
	const { data: selectedSession, isLoading: isSessionLoading } = useChatSession(
		selectedSessionId,
		isModalOpen && Boolean(selectedSessionId),
	);

	const sessions = useMemo(() => data?.sessions || [], [data]);
	const planType = data?.meta?.planType || "free";
	const maxVisible = data?.meta?.maxVisibleSessions;
	const filteredSessions = useMemo(() => {
		const query = search.trim().toLowerCase();
		if (!query) {
			return sessions;
		}

		return sessions.filter((session) => {
			return (
				session.sessionId.toLowerCase().includes(query) ||
				(session.lastMessage || "").toLowerCase().includes(query) ||
				session.updatedAt.toLowerCase().includes(query)
			);
		});
	}, [sessions, search]);

	const rowsPerPage = 10;
	const totalPages = Math.max(1, Math.ceil(filteredSessions.length / rowsPerPage));

	useEffect(() => {
		setCurrentPage(1);
	}, [search, sessions]);

	const currentRows = filteredSessions.slice((currentPage - 1) * rowsPerPage, currentPage * rowsPerPage);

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

	return (
		<div className="OverflowPanel px-2">
			<div className="mx-auto bg-white dark:bg-[#0A0A0A] border dark:border-[#2A2A2A]  px-[30px] pb-[30px] rounded-[5px]">
				<SidebarToggle />
				<div className="mx-auto pt-[30px]">
					<div className="flex items-end justify-between gap-4 mb-6">
						<div>
							<h1 className="!text-[36px] !font-normal dark:text-white text-[#202224]">Chat History</h1>
							<p className="dark:text-white/60 text-base !mb-0">View recent chat sessions and conversation details</p>
						</div>
					</div>
				</div>

				<div className="space-y-4">
					<div className="w-full mx-auto pb-7">
						<div className="mx-auto grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 2xl:grid-cols-4 gap-3">
							<div className="rounded-[5px] bg-[#F3F4F8] dark:bg-[#121212] relative p-4 transition-shadow">
								<div className="flex items-end justify-between gap-3">
									<div className="flex flex-col gap-2">
										<span className="rounded-full bg-green-600 text-xs text-white px-3 py-1 font-medium max-w-fit">
											{planType} plan: {maxVisible === null ? "Unlimited" : `last ${maxVisible ?? 3}`}
										</span>
										<h2 className="text-[16px] text-base font-medium dark:text-[#FFFFFF] mt-4">Recent Chat Sessions</h2>
										<div className="mt-2 flex items-center gap-2 text-sm dark:text-white/60">
											<Clock3 className="h-3.5 w-3.5" />
											Showing the latest {sessions.length} session
										</div>
									</div>

									<div>
										<MessageSquare
											className="h-[40px] w-[40px] text-[#8280FF] bg-[#8280FF]/21 rounded-[8px] absolute top-4 right-4 p-2"
											strokeWidth={1.5}
										/>
									</div>
								</div>
							</div>
						</div>
					</div>

					<div className="TableComponent bg-white dark:bg-[#0A0A0A] border dark:border-[#2A2A2A]  rounded-[5px] mt-6">
						<div className="Table_header flex justify-between items-center border-b-0 border-[#F0F0F0] py-3 px-5 bg-[#FAFAFA] dark:bg-[#121212] rounded-tr-[5px] rounded-tl-[5px]">
							<h2 className="text-2xl dark:text-white text-[#202224]">Session History</h2>
							<InputGroup className="!shadow-[0px] bg-white w-96 h-12 border border-[#202224]/20">
								<InputGroupInput
									placeholder="Search..."
									value={search}
									onChange={(event) => setSearch(event.target.value)}
									className=""
								/>
								<InputGroupAddon>
									<svg
										xmlns="http://www.w3.org/2000/svg"
										width="24"
										height="24"
										viewBox="0 0 24 24"
										fill="none"
										stroke="currentColor"
										strokeWidth="2"
										strokeLinecap="round"
										strokeLinejoin="round"
									>
										<circle cx="11" cy="11" r="8" />
										<path d="m21 21-4.3-4.3" />
									</svg>
								</InputGroupAddon>
							</InputGroup>
						</div>

						<div className="TableSection relative px-5 mt-4">
							<Table>
								<TableHeader className="bg-white dark:bg-[#121212]">
									<TableRow className="hover:bg-transparent">
										<TableHead className="font-bold">Session ID</TableHead>
										<TableHead className="font-bold">Messages</TableHead>
										<TableHead className="font-bold">Updated At</TableHead>
										<TableHead className="font-bold">Actions</TableHead>
									</TableRow>
								</TableHeader>
								<TableBody>
									{currentRows.length === 0 ? (
										<TableRow>
											<TableCell colSpan={5} className="py-8 text-center dark:text-white">
												No chat history found yet.
											</TableCell>
										</TableRow>
									) : (
										currentRows.map((session) => (
											<TableRow key={session.sessionId}>
												<TableCell className="w-4/12 dark:text-white text-[#3E3E3E]">
													{formatSessionId(session.sessionId)}
												</TableCell>
												<TableCell className="dark:text-white text-[#3E3E3E]">{session.messageCount}</TableCell>
												<TableCell className="dark:text-white text-[#3E3E3E]">
													{formatDate(session.updatedAt)}
												</TableCell>
												<TableCell>
													<button
														type="button"
														onClick={() => {
															setSelectedSessionId(session.sessionId);
															setIsModalOpen(true);
														}}
														className="dark:text-white hover:text-[#3168E3] transition-colors cursor-pointer"
														aria-label={`View session ${session.sessionId}`}
													>
														<MessageSquareText strokeWidth={1.25} />
													</button>
												</TableCell>
											</TableRow>
										))
									)}
								</TableBody>
							</Table>

							{totalPages > 1 ? (
								<div className="pt-2">
									<Pagination currentPage={currentPage} totalPages={totalPages} onPageChange={setCurrentPage} />
								</div>
							) : null}
						</div>
					</div>

					<Dialog
						open={isModalOpen}
						onOpenChange={(open) => {
							setIsModalOpen(open);
							if (!open) {
								setSelectedSessionId("");
							}
						}}
					>
						<DialogContent className="sm:max-w-5xl p-0 border-0 bg-transparent [&_[data-slot='dialog-close']]:text-[#202224] dark:[&_[data-slot='dialog-close']]:text-dark [&_[data-slot='dialog-close']]:opacity-100">
							<div className="bg-gradient-to-r from-[#F4F4FF] to-[#FFF1F9] p-5 md:px-6 md:py-10 rounded-2xl">
								<div className="px-4 space-y-4 message_box overflow-y-auto max-h-[70vh]">
									<DialogHeader className="border-b border-gray-200 pb-5">
										<DialogTitle className="text-base">
											<h5 className="text-[24px] text-[#202224]">Session</h5>
											<p className="text-[14px] mt-2 font-normal text-[#202224]">
												{formatSessionId(selectedSessionId)}
											</p>
										</DialogTitle>
									</DialogHeader>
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
																? "chat-area relative p-4 md:py-4 px-6 dark:text-[#202224] rounded-[20px] md:rounded-[24px] rounded-tr-none bg-gradient-to-l from-[#FFFFFF] to-[#FFF1F9] border border-[#F696CD] max-w-[595px] w-fit"
																: "chat-area relative p-4 md:p-6 rounded-[24px] md:rounded-[30px] rounded-tl-none bg-white max-w-[595px] w-fit dark:text-[#202224]"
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
							</div>
						</DialogContent>
					</Dialog>
				</div>
			</div>
		</div>
	);
}
