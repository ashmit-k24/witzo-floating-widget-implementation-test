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

			<div className="py-6 space-y-6 flex gap-2">
				<div className=" border border-gray-medium rounded-[4px] p-4 copy-code font-mono text-sm overflow-hidden">
					<pre
						className="text-[#7DFF8B] px-1 overflow-x-auto"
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
					<Button variant="step_button" onClick={() => handleCopy(singleScriptCode, "single-script")} className="h-13">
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
			<div className="absolute bottom-0 right-0 w-full border border-border-gray">
				{mode === "wizard" && (
					<div className="flex justify-between">
						<div className="w-6/12">
							<Button onClick={onBack} className="w-full border-none" variant={"step_button"}>
								<ArrowLeft className="mr-2 h-5 w-5" />
								Back to Customization
							</Button>
						</div>
						<div className="w-6/12">
							<Button
								onClick={() => {
									if (onComplete) {
										onComplete();
									} else {
										toast.success("You're all set! Deploy your widget and start chatting with visitors.");
									}
								}}
								variant={"next_step_button"}
								className="w-full"
							>
								<span className="z-20 relative flex">
									<CheckCircle2 className="mr-2 h-5 w-5" />
									All Done!
								</span>
							</Button>
						</div>
					</div>
				)}
			</div>
		</div>
	);
}
