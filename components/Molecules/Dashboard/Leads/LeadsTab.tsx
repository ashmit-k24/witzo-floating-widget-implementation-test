"use client";

import { Fragment, useRef, useState } from "react";
import { useLeads, useUpdateLeadStatus, useDeleteLead, type Lead } from "@/providers/leads";
import { Trash2, ChevronDown, ChevronUp, Users } from "lucide-react";
import ShinyText from "@/components/ShinyText";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { InputGroup, InputGroupAddon, InputGroupInput } from "@/components/ui/input-group";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";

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
		<TableRow>
			<TableCell colSpan={12} className="px-6 py-4">
				<div className="overflow-x-auto">
					<table className="w-full border border-gray-200 rounded-lg text-sm">
						<tbody className="divide-y divide-gray-200">
							{/* Chat Summary */}
							<tr>
								<td className="w-1/4 px-4 py-3 font-semibold text-gray-500 uppercase bg-gray-50">Chat Summary</td>
								<td className="px-4 py-3 text-gray-700 break-words whitespace-pre-wrap max-w-0">
									{lead.chat_summary || "No summary available yet."}
								</td>
							</tr>

							{/* Status */}
							<tr>
								<td className="px-4 py-3 font-semibold text-gray-500 uppercase bg-gray-50">Update Status</td>
								<td className="px-4 py-3">
									<Select value={lead.status} onValueChange={(value) => onStatusChange(value)} disabled={isUpdating}>
										<SelectTrigger className="w-[180px] text-sm">
											<SelectValue placeholder="Select status" />
										</SelectTrigger>

										<SelectContent>
											{STATUS_OPTIONS.filter((s) => s.value !== "all").map((s) => (
												<SelectItem key={s.value} value={s.value}>
													{s.label}
												</SelectItem>
											))}
										</SelectContent>
									</Select>
								</td>
							</tr>

							{/* Message Count */}
							<tr>
								<td className="px-4 py-3 font-semibold text-gray-500 uppercase bg-gray-50">Messages in Session</td>
								<td className="px-4 py-3 text-gray-700">{lead.message_count}</td>
							</tr>

							{/* Delete */}
							<tr>
								<td className="px-4 py-3 font-semibold text-gray-500 uppercase bg-gray-50">Actions</td>
								<td className="px-4 py-3">
									<button
										onClick={onDelete}
										disabled={isDeleting}
										className="flex cursor-pointer items-center gap-1.5 text-sm text-red-500 hover:text-red-700 disabled:opacity-50 transition-colors"
									>
										<Trash2 size={14} />
										{isDeleting ? "Deleting..." : "Delete lead"}
									</button>
								</td>
							</tr>
						</tbody>
					</table>
				</div>
			</TableCell>
		</TableRow>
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
	const planLeadLimit = meta?.planLeadLimit ?? meta?.limit;
	const isUnlimitedPlan = planLeadLimit === null;
	const showUpgradeHint =
		!isUnlimitedPlan && typeof planLeadLimit === "number" && meta !== undefined && meta.total >= planLeadLimit;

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
		<div className="">
			{/* Toolbar */}
			<div className="w-full mx-auto bg-gradient-to-r from-[#F4F4FF] to-[#FFF1F9] px-5 pb-7 rounded-2xl">
				<h1>
					<ShinyText text="Leads" className="text-4xl" color="#111111" shineColor="#878787ff" />
				</h1>
				<p className="text-gray-600 mt-1">
					Visitor contact info and chat summaries auto-extracted from widget conversations
				</p>
			</div>

			<div className="Table_header mt-10 flex justify-between items-center border-b border-[#F0F0F0] py-3 px-7 bg-[#FAFAFA] rounded-tr-[20px] rounded-tl-[20px]">
				<InputGroup className="!shadow-[0px] bg-white w-96 h-10 border border-[#202224]/20">
					<InputGroupInput
						placeholder="Search by name, email, company..."
						value={search}
						onChange={(e) => handleSearchChange(e.target.value)}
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

				<div className="flex gap-2 flex-wrap">
					{STATUS_OPTIONS.map((s) => (
						<button
							key={s.value}
							onClick={() => handleStatusFilter(s.value)}
							className={`px-3 py-1.5 text-xs font-medium cursor-pointer rounded-full border transition-colors ${
								statusFilter === s.value
									? "bg-[#3168E3] text-white border-[#3168E3]"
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
					<div className="TableSection relative px-7 mt-4">
						<Table>
							<TableHeader className="bg-white">
								<TableRow className="hover:bg-transparent">
									<TableHead className="font-bold">Name</TableHead>
									<TableHead className="font-bold">Email</TableHead>
									<TableHead className="font-bold">Phone</TableHead>
									<TableHead className="font-bold">Country</TableHead>
									<TableHead className="font-bold">Company</TableHead>
									<TableHead className="font-bold">Status</TableHead>
									<TableHead className="font-bold">Date</TableHead>
									<TableHead className="font-bold"></TableHead>
								</TableRow>
							</TableHeader>
							<TableBody>
								{leads.map((lead) => {
									const isExpanded = expandedId === lead.id;
									return (
										<Fragment key={lead.id}>
											<TableRow
												onClick={() => toggleExpand(lead.id)}
												className="text-[#3E3E3E] cursor-pointer transition-colors"
											>
												<TableCell className="py-4.5">{lead.name || <span>—</span>}</TableCell>
												<TableCell className="py-4.5">{lead.email || <span>—</span>}</TableCell>
												<TableCell className="py-4.5">{lead.phone || <span>—</span>}</TableCell>
												<TableCell className="py-4.5">{lead.country || <span>—</span>}</TableCell>
												<TableCell className="py-4.5">{lead.company || <span>—</span>}</TableCell>
												<TableCell className="py-4.5">
													<span
														className={`px-2.5 py-0.5 rounded-full text-xs font-semibold capitalize ${STATUS_COLORS[lead.status] || "bg-gray-100 text-gray-600"}`}
													>
														{lead.status}
													</span>
												</TableCell>
												<TableCell className="py-4.5">{formatDate(lead.created_at)}</TableCell>
												<TableCell className="py-4.5">
													{isExpanded ? <ChevronUp size={16} /> : <ChevronDown size={16} />}
												</TableCell>
											</TableRow>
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
							</TableBody>
						</Table>
					</div>

					{/* Plan limit note */}
					{meta && (
						<div className="px-6 py-10 border-t border-gray-100 text-center">
							<p className="text-xs text-gray-400">
								{showUpgradeHint
									? `Showing ${leads.length} most recent lead${leads.length !== 1 ? "s" : ""} · Upgrade your plan to see more`
									: `Showing ${leads.length} lead${leads.length !== 1 ? "s" : ""}`}
							</p>
						</div>
					)}
				</>
			)}
		</div>
	);
}
