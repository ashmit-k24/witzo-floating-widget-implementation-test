"use client";

import SidebarToggle from "@/components/Organisms/Dashboard/SidebarToggle";
import ShinyText from "@/components/ShinyText";
import { useCreateFeedback, useFeedbackList, type FeedbackType } from "@/providers/feedback";
import { Loader2, MessageSquareHeart } from "lucide-react";
import { usePathname } from "next/navigation";
import { useState } from "react";
import { toast } from "sonner";

const TYPE_OPTIONS: {
	label: string;
	value: FeedbackType;
}[] = [
	{ label: "Feedback", value: "feedback" },
	{ label: "Suggestion", value: "suggestion" },
];

function formatRelativeTime(dateString: string): string {
	const date = new Date(dateString);
	const diffMs = Date.now() - date.getTime();
	if (Number.isNaN(diffMs)) return "-";
	const diffMinutes = Math.floor(diffMs / 60000);
	if (diffMinutes < 1) return "just now";
	if (diffMinutes < 60) return `${diffMinutes}m ago`;
	const diffHours = Math.floor(diffMinutes / 60);
	if (diffHours < 24) return `${diffHours}h ago`;
	const diffDays = Math.floor(diffHours / 24);
	if (diffDays < 7) return `${diffDays}d ago`;
	return date.toLocaleDateString();
}

export default function FeedbackTab() {
	const pathname = usePathname();
	const [type, setType] = useState<FeedbackType>("feedback");
	const [title, setTitle] = useState("");
	const [message, setMessage] = useState("");
	const { data, isLoading, isError } = useFeedbackList(50);
	const { mutate: submitFeedback, isPending } = useCreateFeedback();

	const onSubmit = (event: React.FormEvent) => {
		event.preventDefault();

		if (message.trim().length < 10) {
			toast.error("Message must be at least 10 characters");
			return;
		}

		submitFeedback(
			{
				type,
				title: title.trim() || undefined,
				message,
				pagePath: pathname || undefined,
			},
			{
				onSuccess: () => {
					setTitle("");
					setMessage("");
					setType("feedback");
					toast.success("Thank you! Your input has been submitted.");
				},
				onError: (error) => {
					toast.error(error.message || "Failed to submit feedback");
				},
			},
		);
	};

	return (
		<div className="OverflowPanel px-2">
			<div className="mx-auto bg-white dark:bg-[#0A0A0A] border dark:border-[#2A2A2A]  px-[30px] pb-[30px] rounded-[5px]">
				<SidebarToggle />

				<div className="mx-auto pt-[30px]">
					<div className="flex items-end justify-between gap-4 mb-6">
						<div>
							<h1 className="!text-[24px] lg:!text-[36px] !font-normal dark:text-white text-[#202224]">
								Feedback & Suggestions
							</h1>
							<p className="dark:text-white/60 text-base !mb-0">
								Share what should be improved next in your dashboard and widget experience.
							</p>
						</div>
					</div>
				</div>

				<div className="space-y-8">
					<form onSubmit={onSubmit} className="rounded-[5px] bg-[#F3F4F8] dark:bg-[#121212] p-5 space-y-4">
						<div className="flex flex-wrap gap-2 mb-10">
							{TYPE_OPTIONS.map((option) => (
								<button
									type="button"
									key={option.value}
									onClick={() => setType(option.value)}
									className={`px-3 py-1.5 text-xs font-medium cursor-pointer rounded-full border transition-colors ${
										type === option.value
											? "bg-[#A960FF26] text-[#121212] dark:text-[#A960FF] border-[#A960FF]"
											: "border-[#4B4B4B] text-[#ADADAD] dark:text-[#ADADAD] hover:bg-[#A960FF26] hover:text-[#A960FF]"
									}`}
								>
									{option.label}
								</button>
							))}
						</div>

						<input
							type="text"
							value={title}
							onChange={(event) => setTitle(event.target.value)}
							maxLength={150}
							placeholder="Title (optional)"
							className="w-full h-14 px-3 rounded-5px border border-[#484848] outline-none"
						/>

						<textarea
							value={message}
							onChange={(event) => setMessage(event.target.value)}
							placeholder="Tell us what is working, what is broken, or what feature you want next..."
							className="w-full min-h-[140px] px-3 py-2 rounded-5px border border-[#484848] outline-none"
							maxLength={5000}
						/>

						<div className="flex items-center justify-between gap-3">
							<p className="text-sm dark:text-white/50 text-[#202224] !mb-0">{message.length}/5000</p>
							<button
								type="submit"
								disabled={isPending}
								className="px-10 py-4 rounded-[5px] bg-black dark:bg-black text-white dark:text-white disabled:opacity-60 cursor-pointer"
							>
								{isPending ? "Submitting..." : "Submit"}
							</button>
						</div>
					</form>

					<div className="rounded-[5px] bg-[#F3F4F8] dark:bg-[#121212] p-5 shadow-sm">
						<div className="flex items-center gap-2 mb-4">
							<MessageSquareHeart className="h-5 w-5 text-blue-600" />
							<h3 className="text-xl dark:text-white text-[#202224] !mb-0">Your Recent Submissions</h3>
						</div>

						{isLoading ? (
							<div className="flex items-center justify-center py-10">
								<Loader2 className="h-6 w-6 animate-spin text-blue-600" />
							</div>
						) : isError ? (
							<p className="text-sm text-red-600 !mb-0">Failed to load your submissions.</p>
						) : !data || data.length === 0 ? (
							<p className="text-sm text-gray-500 !mb-0">No submissions yet.</p>
						) : (
							<div className="space-y-3">
								{data.map((item) => (
									<div
										key={item.id}
										className="rounded-[5px] border border-[#484848] bg-[#F3F4F8] dark:bg-[#121212] p-5"
									>
										<div className="flex items-center justify-between gap-2">
											<span className="inline-flex items-center rounded-full bg-[#A960FF26] text-[#121212] dark:text-[#A960FF] border-[#A960FF] px-3 py-1 text-xs capitalize">
												{item.type}
											</span>
											<span className="text-sm dark:text-white">{formatRelativeTime(item.created_at)}</span>
										</div>
										{item.title ? (
											<p className="text-base mt-4 mb-1 dark:text-white text-[#202224]">{item.title}</p>
										) : null}
										<p className="text-sm dark:text-white/50 text-[#202224] whitespace-pre-wrap break-words !mb-0">
											{item.message}
										</p>
									</div>
								))}
							</div>
						)}
					</div>
				</div>
			</div>
		</div>
	);
}
