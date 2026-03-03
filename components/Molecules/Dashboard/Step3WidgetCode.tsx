"use client";

import { Button } from "@/components/ui/button";
import { IMAGE_URLS } from "@/constants/images.constants";
import { useWidget } from "@/providers/widget";
import { ArrowLeft, CheckCircle2, Copy } from "lucide-react";
import { useState } from "react";
import { toast } from "sonner";
import Image from "next/image";
import StepLogoMarquee from "./StepLogoMarquee";

interface Step3WidgetCodeProps {
	onBack?: () => void;
	onComplete?: () => void;
	mode?: "wizard" | "standalone";
}

export default function Step3WidgetCode({ onBack, onComplete, mode = "wizard" }: Step3WidgetCodeProps) {
	const { data: widget, isLoading } = useWidget();
	const [copiedTab, setCopiedTab] = useState<string | null>(null);

	if (isLoading || !widget) {
		return (
			<div className="flex items-center justify-center min-h-[400px]">
				<div className="animate-spin rounded-full h-12 w-12 border-t-2 border-b-2 border-blue-600"></div>
			</div>
		);
	}

	const handleCopy = (text: string, tab: string) => {
		navigator.clipboard.writeText(text);
		setCopiedTab(tab);
		toast.success("Copied to clipboard!");
		setTimeout(() => setCopiedTab(null), 2000);
	};

	const apiUrl = widget.apiBaseUrl || (typeof window !== "undefined" ? window.location.origin : "");
	const embedScriptUrl = widget.embedScriptUrl || `${apiUrl}/api/v1/embed/${widget.widgetKey}.js`;
	const singleScriptCode = `<script src="${embedScriptUrl}"></script>`;

	return (
		<div className="w-full space-y-6">
			{/* Installation Tabs */}

			<div className="py-6 space-y-6 flex gap-4">
				<div className="bg-white border border-[#E1E1E1] rounded-lg p-4 copy-code font-mono text-sm overflow-hidden">
					<pre
						className="text-[#6D6D6D] px-1 overflow-x-auto"
						style={{
							scrollbarWidth: "none",
							msOverflowStyle: "none",
						}}
						// eslint-disable-next-line @typescript-eslint/no-explicit-any
						onLoad={(e: any) => {
							const element = e.target;
							if (element) {
								element.style.scrollbarWidth = "none";
							}
						}}
					>
						<style>{`pre::-webkit-scrollbar { display: none; }`}</style>
						{singleScriptCode}
					</pre>
				</div>
				<div className="flex gap-2">
					<Button
						variant="default"
						onClick={() => handleCopy(singleScriptCode, "single-script")}
						className=" text-white !py-6.5"
					>
						{copiedTab === "single-script" ? (
							<>
								<CheckCircle2 className="mr-2 h-4 w-4" />
								Copied!
							</>
						) : (
							<>
								<Copy className="mr-2 h-4 w-4" />
								Copy Code
							</>
						)}
					</Button>
				</div>
			</div>

			{/* Navigation */}
			{mode === "wizard" && (
				<div className="flex justify-between pt-4">
					<Button onClick={onBack} variant="default" size="lg" className="px-8">
						<ArrowLeft className="mr-2 h-5 w-5" />
						Back to Customization
					</Button>
					<Button
						onClick={() => {
							if (onComplete) {
								onComplete();
							} else {
								toast.success("You're all set! Deploy your widget and start chatting with visitors.");
							}
						}}
						size="lg"
						className="bg-gradient-to-r from-green-600 to-teal-600 hover:from-green-700 hover:to-teal-700 text-white px-8"
					>
						<CheckCircle2 className="mr-2 h-5 w-5" />
						All Done!
					</Button>
				</div>
			)}

			<div className="fixed right-0 top-0 w-1/2 h-screen z-50 overflow-hidden">
				<Image
					src={IMAGE_URLS.DASHBOARD_BG_ELEMENT}
					alt="Dashboard Background"
					fill
					priority
					className="object-cover"
				/>
				<div className="absolute inset-0 flex flex-col items-center justify-center py-8">
					<h6 className="text-[24px] font-bold text-white">Set Up Witzo on Your Platform</h6>
					<StepLogoMarquee />
				</div>
			</div>
		</div>
	);
}
