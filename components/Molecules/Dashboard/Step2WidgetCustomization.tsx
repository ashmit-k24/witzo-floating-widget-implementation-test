"use client";

import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { useCreateWidget, useUpdateWidget, useWidget, type WidgetConfig } from "@/providers/widget";
import { ArrowLeft, CheckCircle2, Loader2, MessageCircle, Palette, RefreshCw } from "lucide-react";
import { useEffect, useState } from "react";
import { toast } from "sonner";

interface Step2WidgetCustomizationProps {
	onBack?: () => void;
	onNext?: () => void;
	mode?: "wizard" | "standalone";
}

export default function Step2WidgetCustomization({ onBack, onNext, mode = "wizard" }: Step2WidgetCustomizationProps) {
	const { data: widget, isLoading: isLoadingWidget } = useWidget();
	const { mutate: createWidget, isPending: isCreating } = useCreateWidget();
	const { mutate: updateWidget, isPending: isUpdating } = useUpdateWidget();

	const [widgetName, setWidgetName] = useState("My Chatbot");
	const [config, setConfig] = useState<WidgetConfig>({
		primaryColor: "#3b82f6",
		accentColor: "#8b5cf6",
		textColor: "#1f2937",
		backgroundColor: "#ffffff",
		fontFamily: "system-ui, -apple-system, sans-serif",
		fontSize: "14px",
		borderRadius: "12px",
		position: "bottom-right",
		bubbleIcon: "💬",
		welcomeMessage: "Hi! How can I help you today?",
		placeholderText: "Type your message...",
		headerTitle: "Chat with us",
		headerSubtitle: "We typically reply instantly",
		showBranding: true,
		enableSoundNotifications: true,
		theme: "light",
	});

	// Load existing widget config
	useEffect(() => {
		if (widget) {
			setWidgetName(widget.widgetName || "My Chatbot");
			setConfig({ ...config, ...widget.widgetConfig });
		}
	}, [widget]);

	const handleConfigChange = (key: keyof WidgetConfig, value: unknown) => {
		setConfig((prev) => ({ ...prev, [key]: value }));
	};

	const handleSave = () => {
		const widgetData = {
			widgetName,
			widgetConfig: config,
			allowedDomains: [], // Can be empty for now
		};

		if (widget) {
			// Update existing widget
			updateWidget(widgetData, {
				onSuccess: () => {
					toast.success("Widget configuration updated successfully!");
				},
				onError: (error) => {
					toast.error(error.message || "Failed to update widget");
				},
			});
		} else {
			// Create new widget
			createWidget(widgetData, {
				onSuccess: () => {
					toast.success("Widget created successfully!");
				},
				onError: (error) => {
					toast.error(error.message || "Failed to create widget");
				},
			});
		}
	};

	const isPending = isCreating || isUpdating;
	const hasWidget = Boolean(widget);

	if (isLoadingWidget) {
		return (
			<div className="flex items-center justify-center min-h-[400px]">
				<Loader2 className="h-8 w-8 animate-spin text-blue-600" />
				<span className="ml-3 text-gray-600">Loading widget configuration...</span>
			</div>
		);
	}

	return (
		<div className="w-full space-y-6">
			{/* Header */}
			{mode === "wizard" && (
				<div className="text-center mb-8">
					<h1 className="text-3xl font-bold text-gray-900 mb-2">Customize Your Widget</h1>
					<p className="text-gray-600">Design your chatbot widget to match your brand and website style</p>
				</div>
			)}

			<div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
				{/* Configuration Panel */}
				<div className="space-y-6">
					{/* Basic Settings */}
					<div className="bg-white rounded-2xl shadow-lg p-6 border border-gray-200">
						<h2 className="text-xl font-bold text-gray-900 mb-4 flex items-center">
							<MessageCircle className="mr-2 h-5 w-5 text-blue-600" />
							Basic Settings
						</h2>

						<div className="space-y-4">
							<div>
								<Label htmlFor="widgetName">Widget Name</Label>
								<Input
									id="widgetName"
									value={widgetName}
									onChange={(e) => setWidgetName(e.target.value)}
									placeholder="My Chatbot"
									className="mt-1"
								/>
							</div>

							<div>
								<Label htmlFor="headerTitle">Header Title</Label>
								<Input
									id="headerTitle"
									value={config.headerTitle}
									onChange={(e) => handleConfigChange("headerTitle", e.target.value)}
									placeholder="Chat with us"
									className="mt-1"
								/>
							</div>

							<div>
								<Label htmlFor="headerSubtitle">Header Subtitle</Label>
								<Input
									id="headerSubtitle"
									value={config.headerSubtitle}
									onChange={(e) => handleConfigChange("headerSubtitle", e.target.value)}
									placeholder="We typically reply instantly"
									className="mt-1"
								/>
							</div>

							<div>
								<Label htmlFor="welcomeMessage">Welcome Message</Label>
								<Input
									id="welcomeMessage"
									value={config.welcomeMessage}
									onChange={(e) => handleConfigChange("welcomeMessage", e.target.value)}
									placeholder="Hi! How can I help you today?"
									className="mt-1"
								/>
							</div>

							<div>
								<Label htmlFor="placeholderText">Placeholder Text</Label>
								<Input
									id="placeholderText"
									value={config.placeholderText}
									onChange={(e) => handleConfigChange("placeholderText", e.target.value)}
									placeholder="Type your message..."
									className="mt-1"
								/>
							</div>

							<div>
								<Label htmlFor="bubbleIcon">Bubble Icon (Emoji)</Label>
								<Input
									id="bubbleIcon"
									value={config.bubbleIcon}
									onChange={(e) => handleConfigChange("bubbleIcon", e.target.value)}
									placeholder="💬"
									className="mt-1 text-2xl"
									maxLength={2}
								/>
							</div>
						</div>
					</div>

					{/* Appearance Settings */}
					<div className="bg-white rounded-2xl shadow-lg p-6 border border-gray-200">
						<h2 className="text-xl font-bold text-gray-900 mb-4 flex items-center">
							<Palette className="mr-2 h-5 w-5 text-purple-600" />
							Appearance
						</h2>

						<div className="space-y-4">
							<div>
								<Label htmlFor="primaryColor">Primary Color</Label>
								<div className="flex gap-2 mt-1">
									<Input
										id="primaryColor"
										type="color"
										value={config.primaryColor}
										onChange={(e) => handleConfigChange("primaryColor", e.target.value)}
										className="w-20 h-10 p-1 cursor-pointer"
									/>
									<Input
										type="text"
										value={config.primaryColor}
										onChange={(e) => handleConfigChange("primaryColor", e.target.value)}
										placeholder="#3b82f6"
										className="flex-1"
									/>
								</div>
							</div>

							<div>
								<Label htmlFor="accentColor">Accent Color</Label>
								<div className="flex gap-2 mt-1">
									<Input
										id="accentColor"
										type="color"
										value={config.accentColor}
										onChange={(e) => handleConfigChange("accentColor", e.target.value)}
										className="w-20 h-10 p-1 cursor-pointer"
									/>
									<Input
										type="text"
										value={config.accentColor}
										onChange={(e) => handleConfigChange("accentColor", e.target.value)}
										placeholder="#8b5cf6"
										className="flex-1"
									/>
								</div>
							</div>

							<div>
								<Label htmlFor="backgroundColor">Background Color</Label>
								<div className="flex gap-2 mt-1">
									<Input
										id="backgroundColor"
										type="color"
										value={config.backgroundColor}
										onChange={(e) => handleConfigChange("backgroundColor", e.target.value)}
										className="w-20 h-10 p-1 cursor-pointer"
									/>
									<Input
										type="text"
										value={config.backgroundColor}
										onChange={(e) => handleConfigChange("backgroundColor", e.target.value)}
										placeholder="#ffffff"
										className="flex-1"
									/>
								</div>
							</div>

							<div>
								<Label htmlFor="textColor">Text Color</Label>
								<div className="flex gap-2 mt-1">
									<Input
										id="textColor"
										type="color"
										value={config.textColor}
										onChange={(e) => handleConfigChange("textColor", e.target.value)}
										className="w-20 h-10 p-1 cursor-pointer"
									/>
									<Input
										type="text"
										value={config.textColor}
										onChange={(e) => handleConfigChange("textColor", e.target.value)}
										placeholder="#1f2937"
										className="flex-1"
									/>
								</div>
							</div>

							<div>
								<Label htmlFor="borderRadius">Border Radius</Label>
								<select
									id="borderRadius"
									value={config.borderRadius}
									onChange={(e) => handleConfigChange("borderRadius", e.target.value)}
									className="w-full mt-1 px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
								>
									<option value="0px">Square (0px)</option>
									<option value="4px">Small (4px)</option>
									<option value="8px">Medium (8px)</option>
									<option value="12px">Large (12px)</option>
									<option value="16px">Extra Large (16px)</option>
									<option value="24px">Round (24px)</option>
								</select>
							</div>

							<div>
								<Label htmlFor="position">Widget Position</Label>
								<select
									id="position"
									value={config.position}
									onChange={(e) => handleConfigChange("position", e.target.value)}
									className="w-full mt-1 px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
								>
									<option value="bottom-right">Bottom Right</option>
									<option value="bottom-left">Bottom Left</option>
									<option value="top-right">Top Right</option>
									<option value="top-left">Top Left</option>
								</select>
							</div>

							<div>
								<Label htmlFor="theme">Theme</Label>
								<select
									id="theme"
									value={config.theme}
									onChange={(e) => handleConfigChange("theme", e.target.value)}
									className="w-full mt-1 px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
								>
									<option value="light">Light</option>
									<option value="dark">Dark</option>
									<option value="auto">Auto (System)</option>
								</select>
							</div>

							<div className="flex items-center justify-between pt-2">
								<Label htmlFor="showBranding">Show &quot;Powered by Witzo&quot;</Label>
								<input
									id="showBranding"
									type="checkbox"
									checked={config.showBranding}
									onChange={(e) => handleConfigChange("showBranding", e.target.checked)}
									className="w-5 h-5 text-blue-600 rounded focus:ring-2 focus:ring-blue-500 cursor-pointer"
								/>
							</div>

							<div className="flex items-center justify-between">
								<Label htmlFor="enableSound">Enable Sound Notifications</Label>
								<input
									id="enableSound"
									type="checkbox"
									checked={config.enableSoundNotifications}
									onChange={(e) => handleConfigChange("enableSoundNotifications", e.target.checked)}
									className="w-5 h-5 text-blue-600 rounded focus:ring-2 focus:ring-blue-500 cursor-pointer"
								/>
							</div>
						</div>
					</div>
				</div>

				{/* Live Preview */}
				<div className="lg:sticky lg:top-6 lg:self-start">
					<div className="bg-white rounded-2xl shadow-lg p-6 border border-gray-200">
						<h2 className="text-xl font-bold text-gray-900 mb-4 flex items-center justify-between">
							<span>Live Preview</span>
							<RefreshCw className="h-4 w-4 text-gray-400" />
						</h2>

						{/* Preview Container */}
						<div className="relative bg-gray-100 rounded-xl p-8 min-h-[600px]">
							{/* Simulated website background */}
							<div className="absolute inset-0 bg-gradient-to-br from-gray-50 to-gray-200 rounded-xl" />

							{/* Widget Preview */}
							<div
								className={`absolute ${
									config.position === "bottom-right"
										? "bottom-4 right-4"
										: config.position === "bottom-left"
											? "bottom-4 left-4"
											: config.position === "top-right"
												? "top-4 right-4"
												: "top-4 left-4"
								}`}
							>
								{/* Chat Bubble */}
								<div
									className="w-14 h-14 rounded-full shadow-lg flex items-center justify-center cursor-pointer hover:scale-110 transition-transform"
									style={{
										backgroundColor: config.primaryColor,
									}}
								>
									<span className="text-2xl">{config.bubbleIcon}</span>
								</div>

								{/* Chat Window */}
								<div
									className="absolute bottom-16 right-0 w-80 shadow-2xl overflow-hidden"
									style={{
										backgroundColor: config.backgroundColor,
										borderRadius: config.borderRadius,
									}}
								>
									{/* Header */}
									<div
										className="p-4"
										style={{
											background: `linear-gradient(135deg, ${config.primaryColor}, ${config.accentColor})`,
										}}
									>
										<h3 className="font-bold text-white">{config.headerTitle}</h3>
										<p className="text-xs text-white/80">{config.headerSubtitle}</p>
									</div>

									{/* Messages */}
									<div className="p-4 space-y-3 h-80 overflow-y-auto">
										{/* Bot message */}
										<div className="flex gap-2">
											<div
												className="px-4 py-2 max-w-[80%]"
												style={{
													backgroundColor: `${config.primaryColor}20`,
													color: config.textColor,
													borderRadius: config.borderRadius,
												}}
											>
												<p className="text-sm">{config.welcomeMessage}</p>
											</div>
										</div>

										{/* User message */}
										<div className="flex gap-2 justify-end">
											<div
												className="px-4 py-2 text-white max-w-[80%]"
												style={{
													backgroundColor: config.primaryColor,
													borderRadius: config.borderRadius,
												}}
											>
												<p className="text-sm">Hello! I have a question.</p>
											</div>
										</div>

										{/* Bot response */}
										<div className="flex gap-2">
											<div
												className="px-4 py-2 max-w-[80%]"
												style={{
													backgroundColor: `${config.primaryColor}20`,
													color: config.textColor,
													borderRadius: config.borderRadius,
												}}
											>
												<p className="text-sm">Of course! I&apos;d be happy to help. What would you like to know?</p>
											</div>
										</div>
									</div>

									{/* Input */}
									<div className="p-4 border-t border-gray-200">
										<div
											className="flex items-center gap-2 px-3 py-2 border"
											style={{
												borderRadius: config.borderRadius,
												borderColor: `${config.primaryColor}40`,
											}}
										>
											<input
												type="text"
												placeholder={config.placeholderText}
												className="flex-1 outline-none bg-transparent text-sm"
												style={{ color: config.textColor }}
												disabled
											/>
											<button
												className="p-1 rounded-full"
												style={{
													backgroundColor: config.primaryColor,
												}}
											>
												<svg className="w-4 h-4 text-white" fill="currentColor" viewBox="0 0 20 20">
													<path d="M10.894 2.553a1 1 0 00-1.788 0l-7 14a1 1 0 001.169 1.409l5-1.429A1 1 0 009 15.571V11a1 1 0 112 0v4.571a1 1 0 00.725.962l5 1.428a1 1 0 001.17-1.408l-7-14z" />
												</svg>
											</button>
										</div>
									</div>

									{/* Branding */}
									{config.showBranding && (
										<div className="px-4 pb-2 text-center">
											<p className="text-xs text-gray-400">Powered by Witzo</p>
										</div>
									)}
								</div>
							</div>
						</div>

						{/* Save Button */}
						<Button
							onClick={handleSave}
							disabled={isPending}
							className="w-full mt-4 bg-gradient-to-r from-green-600 to-teal-600 hover:from-green-700 hover:to-teal-700 text-white"
						>
							{isPending ? (
								<>
									<Loader2 className="mr-2 h-5 w-5 animate-spin" />
									Saving...
								</>
							) : (
								<>
									<CheckCircle2 className="mr-2 h-5 w-5" />
									{hasWidget ? "Update Configuration" : "Create Widget"}
								</>
							)}
						</Button>
					</div>
				</div>
			</div>

			{/* Navigation Buttons */}
			{mode === "wizard" && (
				<div className="flex justify-between pt-4">
					<Button onClick={onBack} variant="outline" size="lg" className="px-8">
						<ArrowLeft className="mr-2 h-5 w-5" />
						Back
					</Button>
					<Button
						onClick={onNext}
						disabled={!hasWidget}
						size="lg"
						className="bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-700 hover:to-purple-700 text-white px-8"
					>
						{hasWidget ? (
							<>
								Next: Get Widget Code
								<CheckCircle2 className="ml-2 h-5 w-5" />
							</>
						) : (
							"Save configuration to continue"
						)}
					</Button>
				</div>
			)}
		</div>
	);
}
