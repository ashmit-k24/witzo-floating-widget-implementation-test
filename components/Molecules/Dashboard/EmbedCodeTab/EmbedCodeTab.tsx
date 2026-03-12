"use client";

import ShinyText from "@/components/ShinyText";
import { Button } from "@/components/ui/button";
import {
	Dialog,
	DialogContent,
	DialogDescription,
	DialogHeader,
	DialogTitle,
	DialogTrigger,
} from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { IMAGE_URLS } from "@/constants/images.constants";
import { useWidget } from "@/providers/widget";
import { ArrowLeft, CheckCircle2, Copy, Shield } from "lucide-react";
import Image from "next/image";
import { useState } from "react";
import { toast } from "sonner";

interface Step3WidgetCodeProps {
	onBack?: () => void;
	onComplete?: () => void;
	mode?: "wizard" | "standalone";
}

export default function EmbedCodeTab({ onBack, onComplete, mode = "wizard" }: Step3WidgetCodeProps) {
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

	const encodeAttr = (value: string) => value.replace(/"/g, "&quot;");

	const apiUrl = widget.apiBaseUrl || (typeof window !== "undefined" ? window.location.origin : "");
	const embedScriptUrl = widget.embedScriptUrl || `${apiUrl}/api/v1/embed/${widget.widgetKey}.js`;
	const widgetScriptUrl = widget.widgetScriptUrl || "https://unpkg.com/@witzo-ai/chat-widget-embed";
	const singleScriptCode = `<script src="${embedScriptUrl}"></script>`;

	const cfg = widget.widgetConfig || {};
	const manualAttrs = [
		`  header-title="${encodeAttr(cfg.headerTitle || "Text Support")}"`,
		`  welcome-message="${encodeAttr(cfg.welcomeMessage || "**Hello! To assist you better**, may i have your full name ?")}"`,
		`  header-title-color="${encodeAttr(cfg.bannerTextColor || "#ffffff")}"`,
		`  header-background-color="${encodeAttr(cfg.primaryColor || cfg.bannerColor || "#212121")}"`,
		`  send-button-color="${encodeAttr(cfg.accentColor || cfg.sendColor || "#471791")}"`,
		`  user-message-color="${encodeAttr(cfg.primaryColor || cfg.userChatColor || "#212121")}"`,
		`  close-button-color="${encodeAttr(cfg.closeButtonColor || "#ffffff")}"`,
		`  bot-color="${encodeAttr(cfg.botColor || "#ff6699")}"`,
		`  launcher-color="${encodeAttr(cfg.floatingBtnColor || cfg.primaryColor || "#471791")}"`,
		`  launcher-type="${encodeAttr(cfg.floatingType || "small")}"`,
		`  launcher-icon-url="${encodeAttr(cfg.bubbleIcon || "")}"`,
		`  header-logo-url="${encodeAttr(cfg.logoIcon || "")}"`,
		`  input-placeholder="${encodeAttr(cfg.placeholderText || "Type your message...")}"`,
		`  intro-title="${encodeAttr(cfg.introTitle || "Witzo AI")}"`,
		`  intro-message="${encodeAttr(cfg.introMessage || "We're ready to help. Ask anything, from quick questions to complex topics.")}"`,
		`  intro-help-option-one-text="${encodeAttr(cfg.introHelpOptionOneText || "How Witzo works")}"`,
		`  intro-help-option-one-url="${encodeAttr(cfg.introHelpOptionOneUrl || "")}"`,
		`  intro-help-option-two-text="${encodeAttr(cfg.introHelpOptionTwoText || "Explore AI features")}"`,
		`  intro-help-option-two-url="${encodeAttr(cfg.introHelpOptionTwoUrl || "")}"`,
		`  intro-primary-button-text="${encodeAttr(cfg.introPrimaryButtonText || "Let's Chat!")}"`,
		`  intro-secondary-button-text="${encodeAttr(cfg.introSecondaryButtonText || "Just browsing")}"`,
		`  intro-primary-button-background-color="${encodeAttr(cfg.introPrimaryButtonBackgroundColor || cfg.introPrimaryButtonColor || "#121212")}"`,
		`  intro-secondary-button-background-color="${encodeAttr(cfg.introSecondaryButtonBackgroundColor || cfg.introSecondaryButtonColor || "#f3f4f6")}"`,
		`  default-language="${encodeAttr(cfg.defaultLanguage || "en")}"`,
		`  auto-open="${cfg.autoOpen ? "true" : "false"}"`,
	];

	const manualEmbedCode = `<!-- Witzo Chat Widget -->
<witzo-chat
  id="witzoChat"
  api-url="${apiUrl}/api/v1/webhook"
  widget-key="${widget.widgetKey}"
${manualAttrs.join("\n")}
></witzo-chat>
<script src="${widgetScriptUrl}" type="module"></script>`;

	const reactCode = `import { useEffect } from 'react';

function App() {
  useEffect(() => {
    // Load widget script
    const script = document.createElement('script');
    script.src = '${embedScriptUrl}';
    script.async = true;
    document.body.appendChild(script);

    return () => {
      // Cleanup
      document.body.removeChild(script);
      const widget = document.getElementById('witzoChat');
      if (widget) widget.remove();
    };
  }, []);

  return (
    <div className="App">
      {/* Your app content */}
    </div>
  );
}

export default App;`;

	const nextjsCode = `// app/layout.tsx or pages/_app.tsx
import Script from 'next/script';

export default function RootLayout({ children }) {
  return (
    <html>
      <body>
        {children}
        {/* Witzo Chat Widget */}
        <Script
          src="${embedScriptUrl}"
          strategy="lazyOnload"
        />
      </body>
    </html>
  );
}`;

	const platforms = [
		{
			id: "html",
			name: "HTML",
			icon: IMAGE_URLS.HTML_ICONS,
			description: "Add to any HTML website using a single script tag.",
			code: singleScriptCode,
			color: "text-gray-900",
		},
		{
			id: "wordpress",
			name: "WordPress",
			icon: IMAGE_URLS.WORDPRESS_ICONS,
			description: "Add to your theme's footer or use a Custom HTML widget.",
			code: `<!-- Add this to your theme's footer.php or use a Custom HTML widget -->
${singleScriptCode}

<!-- Or use a plugin like "Insert Headers and Footers" -->`,
			color: "text-[#21759B]",
		},
		{
			id: "shopify",
			name: "Shopify",
			icon: IMAGE_URLS.SHOPIFY_ICONS,
			description: "Install on Shopify store via theme settings or footer.",
			code: singleScriptCode,
			color: "text-[#95BF47]",
		},
		{
			id: "wix",
			name: "Wix",
			icon: IMAGE_URLS.WIX_ICONS,
			description: "Add via Settings > Custom Code in your Wix Dashboard.",
			code: singleScriptCode,
			color: "text-black",
		},
		{
			id: "squarespace",
			name: "Squarespace",
			icon: IMAGE_URLS.SQUARESPACE_ICONS,
			description: "Add via Settings > Advanced > Code Injection.",
			code: singleScriptCode,
			color: "text-black",
		},
		{
			id: "react",
			name: "React",
			icon: IMAGE_URLS.REACT_ICONS,
			description: "For React applications (CRA, Vite, etc.)",
			code: reactCode,
			color: "text-[#61DAFB]",
		},
		{
			id: "nextjs",
			name: "Next.js",
			icon: IMAGE_URLS.NEXTJS_ICONS,
			description: "For Next.js 13+ (App Router) or Pages Router.",
			code: nextjsCode,
			color: "text-black",
		},
		{
			id: "manual",
			name: "Advanced",
			icon: IMAGE_URLS.JAVASCRIPT_ICONS,
			description: "Manual embed for full control over the widget element.",
			code: manualEmbedCode,
			color: "text-gray-600",
		},
	];

	return (
		<div className="w-full">
			{/* Header */}
			{mode === "wizard" && (
				<div className="text-center mb-8">
					<div className="inline-flex items-center justify-center w-16 h-16 bg-green-100 rounded-full mb-4">
						<CheckCircle2 className="w-8 h-8 text-green-600" />
					</div>
					<h1 className="text-3xl font-bold text-gray-900 mb-2">Your Widget is Ready!</h1>
					<p className="text-gray-600">
						Copy the code below and add it to your website to start chatting with your visitors
					</p>
				</div>
			)}

			<div className="space-y-2">
				{/* Single Script (Recommended) */}
				<div className="space-y-3 mb-10 mt-5 bg-[#F3F4F8] dark:bg-[#121212] p-5 rounded-[5px]">
					<div className="flex items-center justify-between mb-6">
						<div>
							<h3 className="text-lg text-[#121212] dark:text-white flex items-center">
								<Shield className="mr-2 h-5 w-5 text-purple-900" />
								Single Script
							</h3>
						</div>
						<span className="px-4 py-1 border bg-[#3DB54A21] border-green-700 text-green-700 text-xs font-extrabold rounded-full">
							EASIEST
						</span>
					</div>

					<div className="flex gap-2 justify-start">
						<div className="flex-1">
							<Input
								readOnly
								value={singleScriptCode}
								variant="auth"
								className="text-sm dark:text-green-600/80 p-3 rounded-[5px] border border-[#484848] overflow-x-auto whitespace-pre-wrap break-all"
							/>
						</div>
						<div
							onClick={() => handleCopy(singleScriptCode, "single-script")}
							className="text-sm flex items-center bg-black text-white px-6 !py-4 border border-[#222222] rounded-[5px] gap-2 cursor-pointer"
						>
							<Copy strokeWidth={1} size={20} />
							{copiedTab === "single-script" ? <>Copied!</> : <>Copy Code</>}
						</div>
					</div>
				</div>

				<div className="space-y-3">
					<h2 className="text-2xl font-normal mb-6 dark:text-white">Set Up Witzo on Your Platform</h2>

					<div className="grid grid-cols-2 sm:grid-cols-4 lg:grid-cols-6 xl:grid-cols-8 gap-2 xl:gap-3">
						{platforms.map((platform) => (
							<Dialog key={platform.id}>
								<DialogTrigger asChild>
									<button className="flex flex-col cursor-pointer items-center justify-center gap-3 xl:gap-4 px-2 xl:px-3 py-3 xl:py-4 bg-white dark:bg-[#121212] border dark:border-[#222222] rounded-2xl transition-all group active:scale-95 ">
										<div className="transform group-hover:scale-110 transition-transform duration-300">
											<Image
												src={platform.icon}
												alt={platform.name}
												width={50}
												height={50}
												className="w-[50px] h-[50px] object-contain"
											/>
										</div>
										<span className="dark:text-white">{platform.name}</span>
									</button>
								</DialogTrigger>
								<DialogContent className="sm:max-w-[700px]">
									<DialogHeader>
										<div className="flex items-center gap-3 mb-2">
											<div className="p-2 bg-gray-100 rounded-lg">
												<Image
													src={platform.icon}
													alt={platform.name}
													width={30}
													height={30}
													className="w-[30px] h-[30px] object-contain"
												/>
											</div>
											<DialogTitle>{platform.name} Integration</DialogTitle>
										</div>
										<DialogDescription>{platform.description}</DialogDescription>
									</DialogHeader>

									<div className="relative">
										<div className="border bg-[#3DB54A21] border-green-700 rounded-[5px] p-5 font-mono text-sm overflow-x-auto max-h-[400px]">
											<pre className="whitespace-pre-wrap text-green-500 break-all leading-relaxed">
												{platform.code}
											</pre>
										</div>
										<Button
											onClick={() => handleCopy(platform.code, platform.id)}
											className={`mt-4 w-full ${copiedTab === platform.id ? "bg-green-900 hover:bg-green-700" : "bg-[#111111] hover:bg-[#222222] border dark:border-[#222222]"} text-white h-11`}
										>
											{copiedTab === platform.id ? "Copied!" : "Copy Installation Code"}
										</Button>
									</div>
								</DialogContent>
							</Dialog>
						))}
					</div>
				</div>
			</div>

			{/* Navigation */}
			<div className="absolute bottom-0 right-0 w-full border border-border-gray">
				{mode === "wizard" && (
					<div className="flex justify-between pt-4">
						<Button onClick={onBack} variant="outline" size="lg" className="px-8">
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
			</div>
		</div>
	);
}
