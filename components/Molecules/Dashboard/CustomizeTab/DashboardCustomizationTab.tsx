"use client";

import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { IMAGE_URLS } from "@/constants/images.constants";
import { useCreateWidget, useUpdateWidget, useWidget, type WidgetConfig } from "@/providers/widget";
import { ArrowLeft, CheckCircle2, Loader2, X } from "lucide-react";
import Image from "next/image";
import { useEffect, useState } from "react";
import { toast } from "sonner";

interface Step2WidgetCustomizationProps {
	onBack?: () => void;
	onNext?: () => void;
	mode?: "wizard" | "standalone";
}

export default function DashboardCustomizationTab({ onBack, onNext, mode = "wizard" }: Step2WidgetCustomizationProps) {
	const { data: widget, isLoading: isLoadingWidget } = useWidget();
	const { mutate: createWidget, isPending: isCreating } = useCreateWidget();
	const { mutate: updateWidget, isPending: isUpdating } = useUpdateWidget();

	const [widgetName, setWidgetName] = useState("My Chatbot");

	const [config, setConfig] = useState<WidgetConfig>({
		primaryColor: "#120B14",
		accentColor: "#FC0E3F",
		textColor: "#1f2937",
		backgroundColor: "#ffffff",
		fontFamily: "system-ui, -apple-system, sans-serif",
		fontSize: "14px",
		borderRadius: "12px",
		bubbleIcon: "💬",
		welcomeMessage: "Hi! How can I help you today?",
		placeholderText: "Type your message...",
		headerTitle: "Text Chat",
		showBranding: true,
		enableSoundNotifications: true,
		theme: "light",
	});

	// Load existing widget config
	useEffect(() => {
		if (widget) {
			setWidgetName(widget.widgetName || "My Chatbot");
			setConfig((prev) => ({
				...prev,
				...widget.widgetConfig,
			}));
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

	const handleSaveAndNext = () => {
		const widgetData = {
			widgetName,
			widgetConfig: config,
			allowedDomains: [],
		};

		if (widget) {
			updateWidget(widgetData, {
				onSuccess: () => {
					toast.success("Widget updated!");
					onNext?.();
				},
				onError: (error) => {
					toast.error(error.message || "Failed to update widget");
				},
			});
		} else {
			createWidget(widgetData, {
				onSuccess: () => {
					toast.success("Widget created!");
					onNext?.();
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
		<div className="w-full space-y-6 ">
			<div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
				{/* Configuration Panel */}
				<div className="space-y-6">
					<Accordion type="multiple" defaultValue={["basic", "appearance"]} className="space-y-4">
						{/* ---------------- Basic Settings ---------------- */}
						<AccordionItem value="basic" className="border border-[#E5E7EB] rounded-xl bg-white">
							<AccordionTrigger className="hover:no-underline !shadow-none">
								<div className="flex items-center gap-3">
									<Image src={IMAGE_URLS.BASIC_SETTINGS} alt="Basic Settings" width={20} height={20} />
									<span className="text-lg font-semibold text-gray-900">Basic Settings</span>
								</div>
							</AccordionTrigger>

							<AccordionContent className="px-6 pb-6">
								<div className="space-y-4">
									<div>
										<Label htmlFor="widgetName" variant="auth" className="text-black/70">
											Widget Name
										</Label>
										<Input
											id="widgetName"
											value={widgetName}
											onChange={(e) => setWidgetName(e.target.value)}
											className="mt-1 border border-black/30 h-10"
										/>
									</div>

									<div>
										<Label htmlFor="headerTitle" variant="auth" className="text-black/70">
											Header Title
										</Label>
										<Input
											id="headerTitle"
											value={config.headerTitle}
											onChange={(e) => handleConfigChange("headerTitle", e.target.value)}
											className="mt-1"
										/>
									</div>

									<div>
										<Label htmlFor="welcomeMessage" variant="auth" className="text-black/70">
											Welcome Message
										</Label>
										<Input
											id="welcomeMessage"
											value={config.welcomeMessage}
											onChange={(e) => handleConfigChange("welcomeMessage", e.target.value)}
											className="mt-1"
										/>
									</div>

									<div>
										<Label htmlFor="placeholderText" variant="auth" className="text-black/70">
											Placeholder Text
										</Label>
										<Input
											id="placeholderText"
											value={config.placeholderText}
											onChange={(e) => handleConfigChange("placeholderText", e.target.value)}
											className="mt-1"
										/>
									</div>

									<div>
										<Label htmlFor="bubbleIcon" variant="auth" className="text-black/70">
											Bubble Icon
										</Label>
										<Input
											id="bubbleIcon"
											value={config.bubbleIcon}
											onChange={(e) => {
												const value = e.target.value;
												if (value.startsWith("data:")) {
													toast.warning("Data URLs are not allowed. Please use a valid HTTPS image URL.");
													return;
												}
												handleConfigChange("bubbleIcon", value);
											}}
											className="mt-1 border border-black/30 h-10"
											placeholder="https://example.com/icon.png or 💬"
										/>
									</div>
								</div>
							</AccordionContent>
						</AccordionItem>

						{/* ---------------- Appearance ---------------- */}
						<AccordionItem value="appearance" className="border border-[#E5E7EB] rounded-xl bg-white">
							<AccordionTrigger className="hover:no-underline">
								<div className="flex items-center gap-3">
									<Image src={IMAGE_URLS.APPEARANCE} alt="Appearance" width={20} height={20} />
									<span className="text-lg font-semibold text-gray-900">Appearance</span>
								</div>
							</AccordionTrigger>

							<AccordionContent className="px-6 pb-6">
								<div className="space-y-4">
									{/* Primary Color */}
									<div>
										<Label variant="auth" className="text-black/70">
											Primary Color
										</Label>
										<div className="flex gap-2 mt-1">
											<Input
												type="color"
												value={config.primaryColor}
												onChange={(e) => handleConfigChange("primaryColor", e.target.value)}
												className="w-16 h-10 p-1"
											/>
											<Input
												value={config.primaryColor}
												onChange={(e) => handleConfigChange("primaryColor", e.target.value)}
											/>
										</div>
									</div>

									{/* Accent Color */}
									<div>
										<Label variant="auth" className="text-black/70">
											Accent Color
										</Label>
										<div className="flex gap-2 mt-1">
											<Input
												type="color"
												value={config.accentColor}
												onChange={(e) => handleConfigChange("accentColor", e.target.value)}
												className="w-16 h-10 p-1"
											/>
											<Input
												value={config.accentColor}
												onChange={(e) => handleConfigChange("accentColor", e.target.value)}
											/>
										</div>
									</div>

									{/* Toggles */}
									<div className="flex items-center justify-between pt-2">
										<Label variant="auth" className="text-black/70">
											Show &quot;Powered by Witzo&quot;
										</Label>
										<input
											type="checkbox"
											checked={config.showBranding}
											onChange={(e) => handleConfigChange("showBranding", e.target.checked)}
											className="w-5 h-5"
										/>
									</div>

									<div className="flex items-center justify-between">
										<Label variant="auth" className="text-black/70">
											Enable Sound Notifications
										</Label>
										<input
											type="checkbox"
											checked={config.enableSoundNotifications}
											onChange={(e) => handleConfigChange("enableSoundNotifications", e.target.checked)}
											className="w-5 h-5"
										/>
									</div>
								</div>
							</AccordionContent>
						</AccordionItem>
					</Accordion>

					{/* Navigation Buttons */}
					{mode === "wizard" ? (
						<div className="flex justify-between sticky bottom-0 py-4 mt-4 border-t ">
							<Button
								onClick={onBack}
								size="lg"
								className="px-8 bg-white border border-gray-300 text-gray-800 hover:bg-gray-100"
							>
								<ArrowLeft className="mr-2 h-5 w-5" />
								Back
							</Button>
							{hasWidget && (
								<Button
									onClick={handleSaveAndNext}
									disabled={isPending}
									size="lg"
									className="bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-700 hover:to-purple-700 text-white px-8"
								>
									{isPending ? (
										<>
											<Loader2 className="mr-2 h-5 w-5 animate-spin" />
											Saving...
										</>
									) : (
										<>
											Next: Get Widget Code
											<CheckCircle2 className="ml-2 h-5 w-5" />
										</>
									)}
								</Button>
							)}
						</div>
					) : (
						<div className="flex justify-end pt-4 border-t">
							<Button onClick={handleSave} disabled={isPending} className="min-w-[200px] ">
								{isPending ? (
									<>
										<Loader2 className="mr-2 h-5 w-5 animate-spin" />
										Saving...
									</>
								) : (
									<>{hasWidget ? "Update Configuration" : "Create Widget"}</>
								)}
							</Button>
						</div>
					)}
				</div>

				{/* Live Preview */}
				<div className="sticky top-6 self-start border border-[#E5E7EB] rounded-2xl mt-4 bg-white shadow min-h-[600px] overflow-hidden flex items-center justify-center p-8">
					<div className="relative w-full h-full flex items-center justify-center">
						<div className="relative">
							{/* Widget Preview */}
							<div className="relative">
								{/* Chat Bubble */}
								<div
									className="w-14 h-14 absolute -bottom-10 -right-10 rounded-full shadow-lg flex items-center justify-center cursor-pointer hover:scale-110 transition-transform z-10"
									style={{
										backgroundColor: config.primaryColor,
									}}
								>
									{config.bubbleIcon &&
									(config.bubbleIcon.startsWith("http://") ||
										config.bubbleIcon.startsWith("https://") ||
										config.bubbleIcon.startsWith("data:")) ? (
										// eslint-disable-next-line @next/next/no-img-element
										<img src={config.bubbleIcon} alt="Bubble Icon" width={32} height={32} className="object-contain" />
									) : (
										<span className="text-2xl">{config.bubbleIcon}</span>
									)}
								</div>

								{/* Chat Window */}
								<div
									className="relative w-80 xl:w-[450px] shadow-2xl overflow-hidden"
									style={{
										backgroundColor: config.backgroundColor,
										borderRadius: config.borderRadius,
									}}
								>
									{/* Header */}
									<div
										className="p-4 flex items-center gap-3"
										style={{
											background: config.primaryColor,
										}}
									>
										<Image
											src={IMAGE_URLS.WITZO_EQUALIZER_ICON}
											alt="Witzo Logo"
											width={40}
											height={40}
											className="object-contain"
										/>
										<div className="flex justify-between items-center w-full gap-3">
											<div className="flex items-center gap-2">
												<div>
													<h3 className="font-bold text-white text-sm lg:text-base">{config.headerTitle}</h3>
												</div>
												<div className="text-[10px] bg-[#281B2CDE] px-2 py-1 rounded-[23.28px] border border-[#FFFFFF]/60 text-white/80 whitespace-nowrap">
													<span className="mr-1 text-[#50FF63]">●</span>Online
												</div>
											</div>

											{/* Action buttons */}
											<div className="flex items-center gap-2 lg:gap-4">
												<X className="w-6 h-6 lg:w-8 lg:h-8 border-[2px] border-white rounded-full p-1 lg:p-1.5 text-white cursor-pointer hover:text-white transition-colors" />
											</div>
										</div>
									</div>

									{/* Messages */}
									<div className="p-4 space-y-3 h-64 lg:h-80 overflow-y-auto">
										{/* Bot message */}
										<div className="flex gap-2">
											<div
												className="px-4 py-2 max-w-[80%] !rounded-tl-[0]"
												style={{
													backgroundColor: `${config.accentColor}20`,
													color: config.textColor,
													borderRadius: config.borderRadius,
												}}
											>
												<p className="text-xs lg:text-sm">{config.welcomeMessage}</p>
											</div>
										</div>

										{/* User message */}
										<div className="flex gap-2 justify-end">
											<div
												className="px-4 py-2 text-white max-w-[80%] !rounded-tr-[0]"
												style={{
													backgroundColor: config.primaryColor,
													borderRadius: config.borderRadius,
												}}
											>
												<p className="text-xs lg:text-sm">Hello! I have a question.</p>
											</div>
										</div>

										{/* Bot response */}
										<div className="flex gap-2">
											<div
												className="px-4 py-2 max-w-[80%] !rounded-tl-[0]"
												style={{
													backgroundColor: `${config.accentColor}20`,
													color: config.textColor,
													borderRadius: config.borderRadius,
												}}
											>
												<p className="text-xs lg:text-sm">
													Of course! I&apos;d be happy to help. What would you like to know?
												</p>
											</div>
										</div>
									</div>

									{/* Input */}
									<div className="p-4 border-t border-gray-200">
										<div
											className="flex items-center gap-2 px-3 py-2 border shadow-[0px_16.83px_76.93px_-4.81px_#18274B1F,0px_9.62px_26.44px_-7.21px_#18274B1F]"
											style={{
												borderRadius: config.borderRadius,
												borderColor: `${config.primaryColor}40`,
											}}
										>
											<input
												type="text"
												placeholder={config.placeholderText}
												className="flex-1 outline-none bg-transparent text-xs lg:text-sm"
												style={{ color: config.textColor }}
												disabled
											/>
											<button
												className="p-1 rounded-full"
												style={{
													backgroundColor: config.accentColor,
												}}
											>
												<svg
													className="w-5 h-5 lg:w-6 lg:h-6 rotate-90 p-1 text-white"
													fill="currentColor"
													viewBox="0 0 20 20"
												>
													<path d="M10.894 2.553a1 1 0 00-1.788 0l-7 14a1 1 0 001.169 1.409l5-1.429A1 1 0 009 15.571V11a1 1 0 112 0v4.571a1 1 0 00.725.962l5 1.428a1 1 0 001.17-1.408l-7-14z" />
												</svg>
											</button>
										</div>
									</div>

									{/* Branding */}
									{config.showBranding && (
										<div className="px-4 pb-2 text-center">
											<p className="text-[10px] text-gray-400">Powered by Witzo</p>
										</div>
									)}
								</div>
							</div>
						</div>
					</div>
				</div>
			</div>
		</div>
	);
}
