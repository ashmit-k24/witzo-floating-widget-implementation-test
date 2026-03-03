"use client";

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
		<div className="space-y-8">
			<div className="w-full mx-auto bg-gradient-to-r from-[#F4F4FF] to-[#FFF1F9] px-5 pb-7 rounded-2xl">
				<h1>
					<ShinyText text="Feedback & Suggestions" className="text-4xl" color="#111111" shineColor="#878787ff" />
				</h1>
				<p className="text-gray-600 mt-1">
					Share what should be improved next in your dashboard and widget experience.
				</p>
			</div>

			<form onSubmit={onSubmit} className="rounded-2xl border border-gray-200 bg-white p-5 shadow-sm space-y-4">
				<div className="flex flex-wrap gap-2">
					{TYPE_OPTIONS.map((option) => (
						<button
							type="button"
							key={option.value}
							onClick={() => setType(option.value)}
							className={`px-3 py-1.5 text-xs font-medium cursor-pointer rounded-full border transition-colors ${
								type === option.value
									? "bg-[#3168E3] text-white border-[#3168E3]"
									: "border-gray-200 text-gray-600 hover:bg-gray-50"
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
					className="w-full h-11 px-3 rounded-lg border border-gray-300 outline-none focus:border-blue-500"
				/>

				<textarea
					value={message}
					onChange={(event) => setMessage(event.target.value)}
					placeholder="Tell us what is working, what is broken, or what feature you want next..."
					className="w-full min-h-[140px] px-3 py-2 rounded-lg border border-gray-300 outline-none focus:border-blue-500"
					maxLength={5000}
				/>

				<div className="flex items-center justify-between gap-3">
					<p className="text-xs text-gray-500 !mb-0">{message.length}/5000</p>
					<button
						type="submit"
						disabled={isPending}
						className="h-10 px-4 rounded-lg bg-blue-600 text-white font-semibold disabled:opacity-60 cursor-pointer"
					>
						{isPending ? "Submitting..." : "Submit"}
					</button>
				</div>
			</form>

			<div className="rounded-2xl border border-gray-200 bg-white p-5 shadow-sm">
				<div className="flex items-center gap-2 mb-4">
					<MessageSquareHeart className="h-5 w-5 text-blue-600" />
					<h3 className="text-lg font-semibold text-[#202224] !mb-0">Your Recent Submissions</h3>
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
							<div key={item.id} className="rounded-xl border border-gray-200 bg-gray-50 p-3">
								<div className="flex items-center justify-between gap-2">
									<span className="inline-flex items-center rounded-full bg-blue-100 text-blue-700 px-2 py-0.5 text-xs font-semibold capitalize">
										{item.type}
									</span>
									<span className="text-xs text-gray-500">{formatRelativeTime(item.created_at)}</span>
								</div>
								{item.title ? <p className="text-sm font-semibold mt-2 mb-1 text-[#202224]">{item.title}</p> : null}
								<p className="text-sm text-gray-700 whitespace-pre-wrap break-words !mb-0">{item.message}</p>
							</div>
						))}
					</div>
				)}
			</div>
		</div>
	);
}
