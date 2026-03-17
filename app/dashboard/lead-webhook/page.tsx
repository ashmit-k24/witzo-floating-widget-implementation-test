"use client";

import SidebarToggle from "@/components/Organisms/Dashboard/SidebarToggle";
import { useAuth } from "@/providers/AuthProvider";
import {
	useLeadWebhookConfig,
	useLeadWebhookEvents,
	useRetryLeadWebhookEvent,
	useSaveLeadWebhookConfig,
	useSendLeadWebhookTest,
} from "@/providers/leadWebhook";
import { useEffect, useState } from "react";
import { toast } from "sonner";

function formatDate(value: string | null): string {
	if (!value) return "-";
	const date = new Date(value);
	if (Number.isNaN(date.getTime())) return "-";
	return date.toLocaleString();
}

export default function LeadWebhookPage() {
	const { user } = useAuth();
	const hasWebhookAccess = user?.plan_type === "standard" || user?.plan_type === "enterprise";
	const { data: config, isLoading } = useLeadWebhookConfig(hasWebhookAccess);
	const { data: events = [], isLoading: isEventsLoading } = useLeadWebhookEvents(50, hasWebhookAccess);
	const saveConfigMutation = useSaveLeadWebhookConfig();
	const testMutation = useSendLeadWebhookTest();
	const retryMutation = useRetryLeadWebhookEvent();

	const [webhookUrl, setWebhookUrl] = useState("");
	const [isActive, setIsActive] = useState(true);

	useEffect(() => {
		if (config) {
			setWebhookUrl(config.webhookUrl || "");
			setIsActive(config.isActive);
		}
	}, [config]);

	const onSave = () => {
		saveConfigMutation.mutate(
			{
				webhookUrl,
				isActive,
			},
			{
				onSuccess: (data) => {
					setWebhookUrl(data.webhookUrl);
					setIsActive(data.isActive);
					toast.success("Lead webhook settings updated");
				},
				onError: (error: Error) => {
					toast.error(error.message || "Failed to save webhook settings");
				},
			},
		);
	};

	const onSendTest = () => {
		testMutation.mutate(undefined, {
			onSuccess: () => {
				toast.success("Test event queued. Check delivery logs below.");
			},
			onError: (error: Error) => {
				toast.error(error.message || "Failed to send test event");
			},
		});
	};

	if (!hasWebhookAccess) {
		return (
			<div className="OverflowPanel px-2">
				<div className="mx-auto bg-white dark:bg-[#0A0A0A] dark:border-[#2A2A2A] pb-7.5 px-5 rounded-[5px]">
					<SidebarToggle />

					<div className="mx-auto pt-7.5">
						<div className="flex items-end justify-between gap-4 mb-6">
							<div>
								<h1 className="text-[36px]! !font-normal dark:text-white text-[#202224]">Lead Webhook</h1>
								<p className="dark:text-white/60 text-base !mb-0 mt-4">
									This feature is available on the Standard and Enterprise plans.
								</p>
							</div>
						</div>
					</div>
				</div>
			</div>
		);
	}

	if (isLoading) {
		return (
			<div className="OverflowPanel px-2">
				<div className="mx-auto bg-white dark:bg-[#0A0A0A] dark:border-[#2A2A2A] pb-7.5 px-5 rounded-[5px]">
					<SidebarToggle />
					<div className="pt-7.5 text-gray-500 dark:text-white/50">Loading webhook settings...</div>
				</div>
			</div>
		);
	}

	return (
		<div className="OverflowPanel px-2">
			<div className="mx-auto bg-white dark:bg-[#0A0A0A]  dark:border-[#2A2A2A]  pb-7.5 pb-7.5 px-5 rounded-[5px]">
				<SidebarToggle />

				<div className="mx-auto pt-7.5">
					<div className="flex items-end justify-between gap-4 mb-6">
						<div>
							<h1 className="text-[36px]! !font-normal dark:text-white text-[#202224]">Lead Webhook</h1>
							<p className="dark:text-white/60 text-base !mb-0">
								Deliver all lead events to your CRM endpoint with signed payloads.
							</p>
						</div>
					</div>
				</div>

				<div className="space-y-5">
					<div className="rounded-[5px] bg-[#F3F4F8] dark:bg-[#121212] p-6">
						<div className="grid gap-4">
							<div>
								<label htmlFor="webhookUrl" className="text-sm font-medium dark:text-white">
									Webhook URL
								</label>
								<input
									id="webhookUrl"
									type="url"
									value={webhookUrl}
									onChange={(event) => setWebhookUrl(event.target.value)}
									placeholder="https://your-crm.example.com/webhooks/witzo"
									className="mt-1 h-11 w-full rounded-lg border border-[#484848]  px-3 text-sm outline-none"
								/>
							</div>
							<label className="flex items-center gap-2 text-sm dark:text-white">
								<input type="checkbox" checked={isActive} onChange={(event) => setIsActive(event.target.checked)} />
								Enable webhook delivery
							</label>
						</div>

						<div className="mt-5 flex flex-wrap gap-3">
							<button
								onClick={onSave}
								disabled={saveConfigMutation.isPending}
								className="bg-black text-white px-6 !py-4 border border-[#222222] rounded-[5px] text-sm disabled:opacity-60"
							>
								{saveConfigMutation.isPending ? "Saving..." : "Save Settings"}
							</button>
							<button
								onClick={onSendTest}
								disabled={testMutation.isPending}
								className="rounded-[5px] border border-[#222222]  px-4 py-2 text-sm font-semibold dark:text-white disabled:opacity-60"
							>
								{testMutation.isPending ? "Sending..." : "Send Test Event"}
							</button>
						</div>
					</div>

					<div className="TableComponent  py-5  bg-white dark:bg-[#0A0A0A] border dark:border-[#2A2A2A]  rounded-[5px] mt-6">
						<h3 className="text-lg border-b dark:border-[#2A2A2A] px-7 pb-5 dark:text-white">Delivery Logs</h3>

						<div className="mt-4 px-7 overflow-x-auto">
							<table className="min-w-full text-sm">
								<thead className="bg-[#F3F4F8] dark:bg-[#121212]">
									<tr className="text-left dark:text-white">
										<th className="py-3 font-normal pl-5">Created</th>
										<th className="py-3 font-normal pr-3">Event</th>
										<th className="py-3 font-normal pr-3">Status</th>
										<th className="py-3 font-normal pr-3">Attempts</th>
										<th className="py-3 font-normal pr-3">HTTP</th>
										<th className="py-3 font-normal pr-3">Last Error</th>
										<th className="py-3 font-normal">Action</th>
									</tr>
								</thead>
								<tbody>
									{isEventsLoading ? (
										<tr>
											<td colSpan={7} className="py-4 text-gray-500">
												Loading events...
											</td>
										</tr>
									) : events.length === 0 ? (
										<tr>
											<td colSpan={7} className="py-4 text-center text-gray-500">
												No events yet.
											</td>
										</tr>
									) : (
										events.map((event) => (
											<tr key={event.id} className="border-b border-gray-100 align-top">
												<td className="py-2 pl-3 dark:text-white">{formatDate(event.createdAt)}</td>
												<td className="py-2 pr-3 font-medium dark:text-white">{event.eventType}</td>
												<td className="py-2 pr-3 dark:text-white">{event.status}</td>
												<td className="py-2 pr-3 dark:text-white">
													{event.attempts} / {event.maxAttempts}
												</td>
												<td className="py-2 pr-3 dark:text-white">{event.responseStatus ?? "-"}</td>
												<td className="py-2 pr-3 max-w-[340px] break-words text-red-600">{event.lastError ?? "-"}</td>
												<td className="py-2">
													{event.status !== "delivered" ? (
														<button
															onClick={() =>
																retryMutation.mutate(event.id, {
																	onSuccess: () => toast.success("Retry queued"),
																	onError: (error: Error) => toast.error(error.message || "Failed to retry"),
																})
															}
															disabled={retryMutation.isPending}
															className="rounded border border-gray-300 px-2 py-1 text-xs font-semibold text-gray-700 disabled:opacity-60"
														>
															Retry
														</button>
													) : (
														<span className="text-xs text-green-600">Delivered</span>
													)}
												</td>
											</tr>
										))
									)}
								</tbody>
							</table>
						</div>
					</div>
				</div>
			</div>
		</div>
	);
}
