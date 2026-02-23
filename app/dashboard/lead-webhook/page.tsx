"use client";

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
	const isEnterprise = user?.plan_type === "enterprise";
	const { data: config, isLoading } = useLeadWebhookConfig(isEnterprise);
	const { data: events = [], isLoading: isEventsLoading } = useLeadWebhookEvents(50, isEnterprise);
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

	if (!isEnterprise) {
		return (
			<div className="rounded-2xl border border-gray-200 bg-white p-6">
				<h2 className="text-xl font-semibold text-gray-900">Lead Webhook (Enterprise)</h2>
				<p className="mt-2 text-sm text-gray-600">This feature is available only on the enterprise plan.</p>
			</div>
		);
	}

	if (isLoading) {
		return <div className="rounded-2xl border border-gray-200 bg-white p-6">Loading webhook settings...</div>;
	}

	return (
		<div className="space-y-6">
			<div className="rounded-2xl border border-gray-200 bg-white p-6">
				<h2 className="text-xl font-semibold text-gray-900">Lead Webhook</h2>
				<p className="mt-1 text-sm text-gray-600">Deliver all lead events to your CRM endpoint with signed payloads.</p>

				<div className="mt-5 grid gap-4">
					<div>
						<label htmlFor="webhookUrl" className="text-sm font-medium text-gray-700">
							Webhook URL
						</label>
						<input
							id="webhookUrl"
							type="url"
							value={webhookUrl}
							onChange={(event) => setWebhookUrl(event.target.value)}
							placeholder="https://your-crm.example.com/webhooks/witzo"
							className="mt-1 h-11 w-full rounded-lg border border-gray-300 px-3 text-sm outline-none focus:border-blue-500"
						/>
					</div>
					<label className="flex items-center gap-2 text-sm text-gray-700">
						<input type="checkbox" checked={isActive} onChange={(event) => setIsActive(event.target.checked)} />
						Enable webhook delivery
					</label>
				</div>

				<div className="mt-5 flex flex-wrap gap-3">
					<button
						onClick={onSave}
						disabled={saveConfigMutation.isPending}
						className="rounded-lg bg-blue-600 px-4 py-2 text-sm font-semibold text-white disabled:opacity-60"
					>
						{saveConfigMutation.isPending ? "Saving..." : "Save Settings"}
					</button>
					<button
						onClick={onSendTest}
						disabled={testMutation.isPending}
						className="rounded-lg border border-gray-300 px-4 py-2 text-sm font-semibold text-gray-700 disabled:opacity-60"
					>
						{testMutation.isPending ? "Sending..." : "Send Test Event"}
					</button>
				</div>
			</div>

			<div className="rounded-2xl border border-gray-200 bg-white p-6">
				<h3 className="text-lg font-semibold text-gray-900">Delivery Logs</h3>
				<div className="mt-4 overflow-x-auto">
					<table className="min-w-full text-sm">
						<thead>
							<tr className="border-b border-gray-200 text-left text-gray-500">
								<th className="py-2 pr-3">Created</th>
								<th className="py-2 pr-3">Event</th>
								<th className="py-2 pr-3">Status</th>
								<th className="py-2 pr-3">Attempts</th>
								<th className="py-2 pr-3">HTTP</th>
								<th className="py-2 pr-3">Last Error</th>
								<th className="py-2">Action</th>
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
									<td colSpan={7} className="py-4 text-gray-500">
										No events yet.
									</td>
								</tr>
							) : (
								events.map((event) => (
									<tr key={event.id} className="border-b border-gray-100 align-top">
										<td className="py-2 pr-3 text-gray-700">{formatDate(event.createdAt)}</td>
										<td className="py-2 pr-3 font-medium text-gray-900">{event.eventType}</td>
										<td className="py-2 pr-3 text-gray-700">{event.status}</td>
										<td className="py-2 pr-3 text-gray-700">
											{event.attempts} / {event.maxAttempts}
										</td>
										<td className="py-2 pr-3 text-gray-700">{event.responseStatus ?? "-"}</td>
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
	);
}
