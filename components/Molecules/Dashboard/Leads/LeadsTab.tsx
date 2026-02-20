"use client";

import { Fragment, useRef, useState } from "react";
import { useLeads, useUpdateLeadStatus, useDeleteLead, type Lead } from "@/providers/leads";
import { Search, Trash2, ChevronDown, ChevronUp, Users } from "lucide-react";

const STATUS_COLORS: Record<string, string> = {
	new: "bg-blue-100 text-blue-700",
	contacted: "bg-yellow-100 text-yellow-700",
	qualified: "bg-purple-100 text-purple-700",
	converted: "bg-green-100 text-green-700",
};

const STATUS_OPTIONS = [
	{ value: "all", label: "All" },
	{ value: "new", label: "New" },
	{ value: "contacted", label: "Contacted" },
	{ value: "qualified", label: "Qualified" },
	{ value: "converted", label: "Converted" },
];

function formatDate(dateStr: string) {
	return new Date(dateStr).toLocaleDateString("en-US", {
		month: "short",
		day: "numeric",
		year: "numeric",
	});
}

interface ExpandedRowProps {
	lead: Lead;
	onStatusChange: (status: string) => void;
	onDelete: () => void;
	isUpdating: boolean;
	isDeleting: boolean;
}

function ExpandedRow({ lead, onStatusChange, onDelete, isUpdating, isDeleting }: ExpandedRowProps) {
	return (
		<tr>
			<td colSpan={8} className="px-6 py-4 bg-[#F9F0FF] border-b border-purple-100">
				<div className="grid grid-cols-1 md:grid-cols-2 gap-4">
					<div>
						<p className="text-xs font-semibold text-gray-500 uppercase mb-1">Chat Summary</p>
						<p className="text-sm text-gray-700 leading-relaxed">{lead.chat_summary || "No summary available yet."}</p>
					</div>
					<div className="space-y-3">
						<div>
							<p className="text-xs font-semibold text-gray-500 uppercase mb-1">Update Status</p>
							<select
								value={lead.status}
								onChange={(e) => onStatusChange(e.target.value)}
								disabled={isUpdating}
								className="text-sm border border-gray-200 rounded-lg px-3 py-1.5 bg-white focus:outline-none focus:ring-2 focus:ring-purple-300 disabled:opacity-50"
							>
								{STATUS_OPTIONS.filter((s) => s.value !== "all").map((s) => (
									<option key={s.value} value={s.value}>
										{s.label}
									</option>
								))}
							</select>
						</div>
						<div>
							<p className="text-xs font-semibold text-gray-500 uppercase mb-1">Messages in session</p>
							<p className="text-sm text-gray-700">{lead.message_count}</p>
						</div>
						<button
							onClick={onDelete}
							disabled={isDeleting}
							className="flex items-center gap-1.5 text-sm text-red-500 hover:text-red-700 disabled:opacity-50 transition-colors"
						>
							<Trash2 size={14} />
							{isDeleting ? "Deleting..." : "Delete lead"}
						</button>
					</div>
				</div>
			</td>
		</tr>
	);
}

export default function LeadsTab() {
	const [search, setSearch] = useState("");
	const [debouncedSearch, setDebouncedSearch] = useState("");
	const [statusFilter, setStatusFilter] = useState("all");
	const [expandedId, setExpandedId] = useState<string | null>(null);
	const searchTimeoutRef = useRef<ReturnType<typeof setTimeout> | null>(null);

	const { data, isLoading, error } = useLeads({
		status: statusFilter,
		search: debouncedSearch,
	});

	const { mutate: updateStatus, isPending: isUpdatingStatus } = useUpdateLeadStatus();
	const { mutate: deleteLead, isPending: isDeletingLead } = useDeleteLead();

	const leads = data?.leads || [];
	const meta = data?.meta;

	const handleSearchChange = (value: string) => {
		setSearch(value);
		if (searchTimeoutRef.current) clearTimeout(searchTimeoutRef.current);
		searchTimeoutRef.current = setTimeout(() => {
			setDebouncedSearch(value);
		}, 400);
	};

	const handleStatusFilter = (value: string) => {
		setStatusFilter(value);
	};

	const toggleExpand = (id: string) => {
		setExpandedId((prev) => (prev === id ? null : id));
	};

	if (isLoading) {
		return (
			<div className="flex items-center justify-center h-48">
				<div className="animate-spin rounded-full h-8 w-8 border-t-2 border-b-2 border-purple-500" />
			</div>
		);
	}

	if (error) {
		return <div className="text-center py-12 text-gray-500">Failed to load leads. Please try again.</div>;
	}

	return (
		<div className="bg-white rounded-2xl border border-gray-200 overflow-hidden">
			{/* Toolbar */}
			<div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3 px-6 py-4 border-b border-gray-100">
				<div className="relative w-full sm:w-72">
					<Search className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" size={16} />
					<input
						type="text"
						placeholder="Search by name, email, company..."
						value={search}
						onChange={(e) => handleSearchChange(e.target.value)}
						className="w-full pl-9 pr-4 py-2 text-sm border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-purple-300"
					/>
				</div>
				<div className="flex gap-2 flex-wrap">
					{STATUS_OPTIONS.map((s) => (
						<button
							key={s.value}
							onClick={() => handleStatusFilter(s.value)}
							className={`px-3 py-1.5 text-xs font-medium rounded-full border transition-colors ${
								statusFilter === s.value
									? "bg-purple-600 text-white border-purple-600"
									: "border-gray-200 text-gray-600 hover:bg-gray-50"
							}`}
						>
							{s.label}
						</button>
					))}
				</div>
			</div>

			{/* Empty state */}
			{leads.length === 0 ? (
				<div className="flex flex-col items-center justify-center py-20 text-center px-4">
					<div className="w-14 h-14 rounded-full bg-purple-50 flex items-center justify-center mb-4">
						<Users className="text-purple-400" size={24} />
					</div>
					<p className="text-gray-700 font-semibold text-lg mb-1">No leads yet</p>
					<p className="text-gray-400 text-sm max-w-xs">
						Leads are auto-captured when visitors share their contact info during a chat on your widget.
					</p>
				</div>
			) : (
				<>
					<div className="overflow-x-auto">
						<table className="w-full text-sm">
							<thead>
								<tr className="bg-gray-50 border-b border-gray-100">
									<th className="px-6 py-3 text-left text-xs font-semibold text-gray-500 uppercase">Name</th>
									<th className="px-6 py-3 text-left text-xs font-semibold text-gray-500 uppercase">Email</th>
									<th className="px-6 py-3 text-left text-xs font-semibold text-gray-500 uppercase">Phone</th>
									<th className="px-6 py-3 text-left text-xs font-semibold text-gray-500 uppercase">Country</th>
									<th className="px-6 py-3 text-left text-xs font-semibold text-gray-500 uppercase">Company</th>
									<th className="px-6 py-3 text-left text-xs font-semibold text-gray-500 uppercase">Status</th>
									<th className="px-6 py-3 text-left text-xs font-semibold text-gray-500 uppercase">Date</th>
									<th className="px-6 py-3 text-left text-xs font-semibold text-gray-500 uppercase"></th>
								</tr>
							</thead>
							<tbody>
								{leads.map((lead) => {
									const isExpanded = expandedId === lead.id;
									return (
										<Fragment key={lead.id}>
											<tr
												onClick={() => toggleExpand(lead.id)}
												className="border-b border-gray-50 hover:bg-gray-50 cursor-pointer transition-colors"
											>
												<td className="px-6 py-3 font-medium text-gray-800">
													{lead.name || <span className="text-gray-400">—</span>}
												</td>
												<td className="px-6 py-3 text-gray-600">
													{lead.email || <span className="text-gray-400">—</span>}
												</td>
												<td className="px-6 py-3 text-gray-600">
													{lead.phone || <span className="text-gray-400">—</span>}
												</td>
												<td className="px-6 py-3 text-gray-600">
													{lead.country || <span className="text-gray-400">—</span>}
												</td>
												<td className="px-6 py-3 text-gray-600">
													{lead.company || <span className="text-gray-400">—</span>}
												</td>
												<td className="px-6 py-3">
													<span
														className={`px-2.5 py-0.5 rounded-full text-xs font-semibold capitalize ${STATUS_COLORS[lead.status] || "bg-gray-100 text-gray-600"}`}
													>
														{lead.status}
													</span>
												</td>
												<td className="px-6 py-3 text-gray-500 whitespace-nowrap">{formatDate(lead.created_at)}</td>
												<td className="px-6 py-3 text-gray-400">
													{isExpanded ? <ChevronUp size={16} /> : <ChevronDown size={16} />}
												</td>
											</tr>
											{isExpanded && (
												<ExpandedRow
													lead={lead}
													isUpdating={isUpdatingStatus}
													isDeleting={isDeletingLead}
													onStatusChange={(status) => updateStatus({ id: lead.id, status })}
													onDelete={() => {
														deleteLead(lead.id);
														setExpandedId(null);
													}}
												/>
											)}
										</Fragment>
									);
								})}
							</tbody>
						</table>
					</div>

					{/* Plan limit note */}
					{meta && (
						<div className="px-6 py-3 border-t border-gray-100">
							<p className="text-xs text-gray-400">
								Showing {leads.length} most recent lead{leads.length !== 1 ? "s" : ""} · Upgrade your plan to see more
							</p>
						</div>
					)}
				</>
			)}
		</div>
	);
}
