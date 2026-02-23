"use client";

import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { IMAGE_URLS } from "@/constants/images.constants";
import { SUPPORTED_CHAT_LANGUAGES } from "@/constants/languages.constants";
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

export default function Step2WidgetCustomization({ onBack, onNext, mode = "wizard" }: Step2WidgetCustomizationProps) {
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
		bubbleIcon: "?",
		welcomeMessage: "Hi! How can I help you today?",
		placeholderText: "Type your message...",
		headerTitle: "Text Chat",
		showBranding: true,
		enableSoundNotifications: true,
		theme: "light",
		defaultLanguage: "en",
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
		const normalizedConfig = {
			...config,
			showBranding: true,
			enableSoundNotifications: false,
		};
		const widgetData = {
			widgetName,
			widgetConfig: normalizedConfig,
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
		const normalizedConfig = {
			...config,
			showBranding: true,
			enableSoundNotifications: false,
		};
		const widgetData = {
			widgetName,
			widgetConfig: normalizedConfig,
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
		<div className="w-full space-y-6 step2WidgetCustomization">
			<div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
				{/* Configuration Panel */}
				<div className="space-y-6 pr-10 flex flex-col justify-between xl:min-h-[50vh]">
					<Accordion type="single" defaultValue="basic" className="space-y-4" collapsible>
						{/* ---------------- Basic Settings ---------------- */}
						<AccordionItem
							value="basic"
							className="border border-[#E5E7EB] !px-[20px] !py-[16px] !rounded-[5px] bg-[#F9FAFB] !shadow-[0px]"
						>
							<AccordionTrigger className="hover:no-underline !shadow-none [&_div:nth-child(2)]:!shadow-none [&_div:nth-child(2)]:!bg-transparent">
								<div className="flex items-center gap-3">
									<Image src={IMAGE_URLS.BASIC_SETTINGS} alt="Basic Settings" width={20} height={20} />
									<span className="text-xl font-semibold text-gray-900">Basic Settings</span>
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
											className="mt-1 border border-black/30 h-12 focus:shadow-[0px]"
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
											className="mt-1 border border-black/30 h-12  focus:shadow-[0px]"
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
											className="mt-1 border border-black/30 h-12  focus:shadow-[0px]"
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
											className="mt-1 border border-black/30 h-12  focus:shadow-[0px]"
										/>
									</div>

									<div>
										<Label htmlFor="defaultLanguage" variant="auth" className="text-black/70">
											Default Language
										</Label>
										<select
											id="defaultLanguage"
											value={config.defaultLanguage || "en"}
											onChange={(e) => handleConfigChange("defaultLanguage", e.target.value)}
											className="mt-1 border border-black/30 h-12 w-full rounded-md px-3 bg-white text-sm focus:outline-none"
										>
											{SUPPORTED_CHAT_LANGUAGES.map((language) => (
												<option key={language.code} value={language.code}>
													{language.label}
												</option>
											))}
										</select>
									</div>

									<div>
										<Label htmlFor="bubbleIcon" variant="auth" className="text-black/70">
											Bubble Image URL
										</Label>
										<Input
											id="bubbleIcon"
											value={config.bubbleIcon}
											onChange={(e) => {
												const value = e.target.value;
												if (/^(data:|blob:|javascript:)/i.test(value.trim())) {
													toast.warning(
														"Only direct image links are allowed. Use a URL starting with http:// or https://",
													);
													return;
												}
												handleConfigChange("bubbleIcon", value);
											}}
											className="mt-1  border border-black/30 h-12  focus:shadow-[0px]"
											placeholder="https://example.com/icon.png or ?"
										/>
									</div>

									<div>
										<Label htmlFor="logoIcon" variant="auth" className="text-black/70">
											Header Icon URL
										</Label>
										<Input
											id="logoIcon"
											value={config.logoIcon || ""}
											onChange={(e) => {
												const value = e.target.value;
												if (/^(data:|blob:|javascript:)/i.test(value.trim())) {
													toast.warning(
														"Only direct image links are allowed. Use a URL starting with http:// or https://",
													);
													return;
												}
												handleConfigChange("logoIcon", value);
											}}
											className="mt-1 border border-black/30 h-12 focus:shadow-[0px]"
											placeholder="https://example.com/header-icon.png"
										/>
									</div>
								</div>
							</AccordionContent>
						</AccordionItem>

						{/* ---------------- Appearance ---------------- */}
						<AccordionItem
							value="appearance"
							className="border border-[#E5E7EB] !px-[20px] !py-[16px]  !rounded-[5px] bg-[#F9FAFB] !shadow-[0px]"
						>
							<AccordionTrigger className="hover:no-underline !shadow-none [&_div:nth-child(2)]:!shadow-none [&_div:nth-child(2)]:!bg-transparent">
								<div className="flex items-center gap-3">
									<Image src={IMAGE_URLS.APPEARANCE} alt="Appearance" width={20} height={20} />
									<span className="text-xl font-semibold text-gray-900">Appearance</span>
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
												variant="auth"
												value={config.primaryColor}
												onChange={(e) => handleConfigChange("primaryColor", e.target.value)}
												className="w-15 h-12 p-1"
											/>
											<Input
												value={config.primaryColor}
												variant="auth"
												className="border border-black/30 h-12 !shadow-[0px] focus:shadow-[0px]"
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
												className="w-15 h-12 p-1"
											/>
											<Input
												value={config.accentColor}
												className="border border-black/30 h-12  focus:shadow-[0px]"
												onChange={(e) => handleConfigChange("accentColor", e.target.value)}
											/>
										</div>
									</div>
								</div>
							</AccordionContent>
						</AccordionItem>
					</Accordion>
					{/* Navigation Buttons */}
					{mode === "wizard" && (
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
								<Button onClick={handleSaveAndNext} disabled={isPending} size="lg" className="px-8">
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
					)}
				</div>

				{/* Live Preview */}
				<div className="fixed right-0 top-0 w-1/2 h-screen z-50 overflow-hidden">
					<Image
						src={IMAGE_URLS.DASHBOARD_BG_ELEMENT}
						alt="Dashboard Background"
						fill
						priority
						className="object-cover"
					/>

					<div className="absolute inset-0 flex items-center justify-center p-8">
						<div>
							{/* Widget Preview */}
							<div className={`absolute bottom-[12%] right-[19%]`}>
								{/* Chat Bubble */}
								<div
									className="w-14 h-14 relative -right-7 rounded-full shadow-lg flex items-center justify-center cursor-pointer hover:scale-110 transition-transform"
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
									className="absolute bottom-16 right-0 w-[32vw] lg:w-[32vw] xl:w-[30vw] shadow-2xl overflow-hidden"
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
										{config.logoIcon &&
										(config.logoIcon.startsWith("http://") || config.logoIcon.startsWith("https://")) ? (
											// eslint-disable-next-line @next/next/no-img-element
											<img src={config.logoIcon} alt="Header Icon" width={40} height={40} className="object-contain" />
										) : (
											<Image
												src={IMAGE_URLS.WITZO_EQUALIZER_ICON}
												alt="Witzo Logo"
												width={40}
												height={40}
												className="object-contain"
											/>
										)}
										<div className="flex justify-between items-center w-full gap-3">
											<div className="flex items-center gap-2">
												<div>
													<h3 className="font-bold text-white">{config.headerTitle}</h3>
												</div>
												{/* <div className="text-xs bg-[#281B2CDE] px-2 py-1 rounded-[23.28px] border border-[#FFFFFF]/60 text-white/80">
													<span className="mr-2 text-[#50FF63]">●</span>Online & Ready
												</div> */}
											</div>

											{/* Action buttons */}
											<div className="flex items-center gap-4">
												{/* <ArrowLeft className="w-8 h-8 border-[2px] border-white rounded-full p-1.5 text-white cursor-pointer hover:text-white transition-colors" /> */}
												<X className="w-8 h-8 border-[2px] border-white rounded-full p-1.5 text-white cursor-pointer hover:text-white transition-colors" />
											</div>
										</div>
									</div>

									{/* Messages */}
									<div className="p-4 space-y-3 h-[40vh] overflow-y-auto">
										{/* Bot message */}
										<div className="flex gap-2">
											<div
												className="w-10 h-10 rounded-full flex justify-center items-center"
												style={{
													backgroundColor: `${config.accentColor}`,
													color: config.textColor,
												}}
											>
												<svg
													xmlns="http://www.w3.org/2000/svg"
													width="24"
													height="24"
													viewBox="0 0 31 30"
													fill="currentColor"
												>
													<path
														fillRule="evenodd"
														clipRule="evenodd"
														d="M15.4326 28.3869C15.4328 28.9464 16.0904 29.2471 16.5137 28.881L23.8389 22.5431L26.7051 20.0636L26.7354 20.0382C26.9024 19.9023 27.0644 19.7605 27.2236 19.6154L27.2607 19.5831C28.0839 18.8183 28.7916 17.9334 29.3574 16.9533C30.323 15.2848 30.876 13.3442 30.876 11.2716C30.8759 10.6139 30.82 9.96701 30.7129 9.34096C30.4828 7.99245 30.0162 6.72656 29.3564 5.58803C27.4223 2.24588 23.8337 0.00014669 19.7266 0.000137513L11.1592 0.000138262C7.05066 0.000138621 3.4615 2.24581 1.52734 5.58803C0.561693 7.25645 0.00789773 9.199 0.00781095 11.2716C0.00782123 13.3442 0.560869 15.2849 1.52637 16.9533C3.46047 20.297 7.05051 22.5431 11.1592 22.5431L14.7783 22.5431C15.1389 22.5431 15.4321 22.8359 15.4326 23.1964L15.4326 28.3869ZM16.1758 21.8019C15.8799 22.0472 15.4329 21.8366 15.4326 21.4523L15.4326 17.6076C15.4324 17.2469 15.1391 16.9533 14.7783 16.9533L10.9785 16.9533C10.8348 16.9519 10.6793 16.9469 10.5146 16.9337C10.3532 16.9206 10.2019 16.9014 10.0625 16.879L10.0615 16.8771L10.0596 16.8751C7.39193 16.4331 5.35647 14.0942 5.35644 11.2716C5.35668 8.44864 7.39284 6.10482 10.0625 5.66225C10.3604 5.61206 10.6663 5.58803 10.9785 5.58803L19.7607 5.58803L19.7617 5.58705L19.7627 5.58705C22.8672 5.58753 25.3835 8.13219 25.3838 11.2706C25.3837 12.1198 25.1345 12.9487 25.126 12.9767C24.7719 14.1034 24.1436 14.8521 23.7764 15.2287L23.292 15.6466L23.2812 15.6554L21.9482 16.8087L16.1758 21.8019Z"
														fill="white"
													/>
													<rect x="17.125" y="9.35791" width="0.817293" height="4.49511" rx="0.408647" fill="white" />
													<rect x="10.9922" y="9.76709" width="0.817293" height="3.67782" rx="0.408647" fill="white" />
													<rect x="15.0781" y="8.94922" width="0.817293" height="5.31241" rx="0.408647" fill="white" />
													<rect x="21.2109" y="10.583" width="0.817293" height="2.45188" rx="0.408647" fill="white" />
													<rect x="8.94922" y="10.583" width="0.817293" height="2.45188" rx="0.408647" fill="white" />
													<rect x="19.1602" y="9.76709" width="0.817293" height="3.67782" rx="0.408647" fill="white" />
													<rect x="13.0312" y="9.35791" width="0.817293" height="4.49511" rx="0.408647" fill="white" />
												</svg>
											</div>
											<div
												className="px-4 py-2 max-w-[80%] !rounded-tl-[0]"
												style={{
													backgroundColor: `${config.accentColor}20`,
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
												className="px-4 py-2 text-white max-w-[80%] !rounded-tr-[0]"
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
												className="w-10 h-10 rounded-full flex justify-center items-center"
												style={{
													backgroundColor: `${config.accentColor}`,
													color: config.textColor,
												}}
											>
												<svg
													xmlns="http://www.w3.org/2000/svg"
													width="24"
													height="24"
													viewBox="0 0 31 30"
													fill="currentColor"
												>
													<path
														fillRule="evenodd"
														clipRule="evenodd"
														d="M15.4326 28.3869C15.4328 28.9464 16.0904 29.2471 16.5137 28.881L23.8389 22.5431L26.7051 20.0636L26.7354 20.0382C26.9024 19.9023 27.0644 19.7605 27.2236 19.6154L27.2607 19.5831C28.0839 18.8183 28.7916 17.9334 29.3574 16.9533C30.323 15.2848 30.876 13.3442 30.876 11.2716C30.8759 10.6139 30.82 9.96701 30.7129 9.34096C30.4828 7.99245 30.0162 6.72656 29.3564 5.58803C27.4223 2.24588 23.8337 0.00014669 19.7266 0.000137513L11.1592 0.000138262C7.05066 0.000138621 3.4615 2.24581 1.52734 5.58803C0.561693 7.25645 0.00789773 9.199 0.00781095 11.2716C0.00782123 13.3442 0.560869 15.2849 1.52637 16.9533C3.46047 20.297 7.05051 22.5431 11.1592 22.5431L14.7783 22.5431C15.1389 22.5431 15.4321 22.8359 15.4326 23.1964L15.4326 28.3869ZM16.1758 21.8019C15.8799 22.0472 15.4329 21.8366 15.4326 21.4523L15.4326 17.6076C15.4324 17.2469 15.1391 16.9533 14.7783 16.9533L10.9785 16.9533C10.8348 16.9519 10.6793 16.9469 10.5146 16.9337C10.3532 16.9206 10.2019 16.9014 10.0625 16.879L10.0615 16.8771L10.0596 16.8751C7.39193 16.4331 5.35647 14.0942 5.35644 11.2716C5.35668 8.44864 7.39284 6.10482 10.0625 5.66225C10.3604 5.61206 10.6663 5.58803 10.9785 5.58803L19.7607 5.58803L19.7617 5.58705L19.7627 5.58705C22.8672 5.58753 25.3835 8.13219 25.3838 11.2706C25.3837 12.1198 25.1345 12.9487 25.126 12.9767C24.7719 14.1034 24.1436 14.8521 23.7764 15.2287L23.292 15.6466L23.2812 15.6554L21.9482 16.8087L16.1758 21.8019Z"
														fill="white"
													/>
													<rect x="17.125" y="9.35791" width="0.817293" height="4.49511" rx="0.408647" fill="white" />
													<rect x="10.9922" y="9.76709" width="0.817293" height="3.67782" rx="0.408647" fill="white" />
													<rect x="15.0781" y="8.94922" width="0.817293" height="5.31241" rx="0.408647" fill="white" />
													<rect x="21.2109" y="10.583" width="0.817293" height="2.45188" rx="0.408647" fill="white" />
													<rect x="8.94922" y="10.583" width="0.817293" height="2.45188" rx="0.408647" fill="white" />
													<rect x="19.1602" y="9.76709" width="0.817293" height="3.67782" rx="0.408647" fill="white" />
													<rect x="13.0312" y="9.35791" width="0.817293" height="4.49511" rx="0.408647" fill="white" />
												</svg>
											</div>
											<div
												className="px-4 py-2 max-w-[80%] !rounded-tl-[0]"
												style={{
													backgroundColor: `${config.accentColor}20`,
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
											className="flex items-center gap-2 px-3 py-2 border shadow-[0px_16.83px_76.93px_-4.81px_#18274B1F,0px_9.62px_26.44px_-7.21px_#18274B1F]"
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
													backgroundColor: config.accentColor,
												}}
											>
												<svg className="w-6 h-6 rotate-90 p-1 text-white" fill="currentColor" viewBox="0 0 20 20">
													<path d="M10.894 2.553a1 1 0 00-1.788 0l-7 14a1 1 0 001.169 1.409l5-1.429A1 1 0 009 15.571V11a1 1 0 112 0v4.571a1 1 0 00.725.962l5 1.428a1 1 0 001.17-1.408l-7-14z" />
												</svg>
											</button>
										</div>
									</div>

									{/* Branding */}
									<div className="px-4 pb-2 text-center">
										<p className="text-xs text-gray-400">Powered by Witzo</p>
									</div>
								</div>
							</div>
						</div>

						{/* Save Button */}
						<Button onClick={handleSave} disabled={isPending} className="min-w-[200px] mx-auto absolute bottom-7 mt-4 ">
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
				</div>
			</div>
		</div>
	);
}
