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
import { useWidget } from "@/providers/widget";
import { ArrowLeft, CheckCircle2, Shield } from "lucide-react";
import { useState } from "react";
import { toast } from "sonner";

// Technology Icons
const ReactIcon = () => (
	<svg viewBox="-11.5 -10.23174 23 20.46348" className="h-6 w-6" fill="none" xmlns="http://www.w3.org/2000/svg">
		<circle cx="0" cy="0" r="2.05" fill="#61DAFB" />
		<g stroke="#61DAFB" strokeWidth="1" fill="none">
			<ellipse rx="11" ry="4.2" />
			<ellipse rx="11" ry="4.2" transform="rotate(60)" />
			<ellipse rx="11" ry="4.2" transform="rotate(120)" />
		</g>
	</svg>
);

const NextjsIcon = () => (
	<svg viewBox="0 0 128 128" className="h-6 w-6" fill="none" xmlns="http://www.w3.org/2000/svg">
		<circle cx="64" cy="64" r="64" fill="black" />
		<path d="M109.5 109.5L54.5 35.5h-10v57h8v-43l48.5 61.5c3-1.5 6-3.5 8.5-6.5z" fill="url(#paint0_linear)" />
		<rect x="79.5" y="35.5" width="8" height="57" fill="url(#paint1_linear)" />
		<defs>
			<linearGradient id="paint0_linear" x1="109" y1="116.5" x2="28" y2="21" gradientUnits="userSpaceOnUse">
				<stop stopColor="white" />
				<stop offset="1" stopColor="white" stopOpacity="0" />
			</linearGradient>
			<linearGradient id="paint1_linear" x1="83.5" y1="35.5" x2="83.5" y2="108.5" gradientUnits="userSpaceOnUse">
				<stop stopColor="white" />
				<stop offset="1" stopColor="white" stopOpacity="0" />
			</linearGradient>
		</defs>
	</svg>
);

const WordPressIcon = () => (
	<svg viewBox="0 0 600 600" className="h-6 w-6" fill="none" xmlns="http://www.w3.org/2000/svg">
		<circle cx="300" cy="300" r="285" fill="#21759B" />
		<path
			fill="#fff"
			d="M451 433l-45-132-44 132h89zm-136-224c0-26-9-46-17-60-12-21-23-40-23-62 0-25 19-48 46-48 2 0 4 0 6 1s-6 7-6 16c0 23 34 22 34 68 0 25-13 47-23 65-11 20-22 39-17 60 7 28 39 12 39-44l1-6zm-17 101l-50 148-51-148h102zm-152 123l-44-132h88l-44 132z"
		/>
	</svg>
);

const ShopifyIcon = () => (
	<svg viewBox="0 0 24 24" className="h-6 w-6" fill="none" xmlns="http://www.w3.org/2000/svg">
		<path
			d="M17.433 7.824L10.378 1.956a1.353 1.353 0 00-1.745 0L1.578 7.824a1.35 1.35 0 00-.471 1.03v11.777a1.35 1.35 0 001.35 1.35h14.976a1.35 1.35 0 001.35-1.35V8.854a1.35 1.35 0 00-.35-1.03z"
			fill="#95BF47"
		/>
		<path d="M12 21a9 9 0 100-18 9 9 0 000 18z" fill="#fff" opacity=".3" />
		<path d="M15 11.5l-3-3-3 3M12 8.5v6" stroke="#fff" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
	</svg>
);

const WixIcon = () => (
	<div className="h-6 w-6 flex items-center justify-center font-black text-[10px] leading-none bg-black text-white rounded-sm">
		WIX
	</div>
);

const SquarespaceIcon = () => (
	<svg viewBox="0 0 24 24" className="h-6 w-6" fill="currentColor" xmlns="http://www.w3.org/2000/svg">
		<path d="M16.14 14.16a2.27 2.27 0 0 1-1.61.68H9.3l4.63-4.63a6.79 6.79 0 0 0 0-9.59L12.4 0H4a4 4 0 0 0-4 4v8.32l1.61-1.61a2.27 2.27 0 0 1 1.61-.68h5.27l-4.63 4.63a6.79 6.79 0 0 0 0 9.59L5.34 24H14c2.21 0 4-1.79 4-4v-8.32l-1.86 2.48z" />
	</svg>
);

const HtmlIcon = () => (
	<svg
		viewBox="0 0 24 24"
		className="h-6 w-6"
		fill="none"
		stroke="currentColor"
		strokeWidth="2.5"
		strokeLinecap="round"
		strokeLinejoin="round"
		xmlns="http://www.w3.org/2000/svg"
	>
		<path d="m18 16 4-4-4-4" />
		<path d="m6 8-4 4 4 4" />
		<path d="m14.5 4-5 16" />
	</svg>
);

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

	const apiUrl = process.env.NEXT_PUBLIC_BACKEND_API_URL || "http://localhost:3008";
	const singleScriptCode = `<script src="${apiUrl}/api/v1/embed/${widget.widgetKey}.js"></script>`;

	const manualEmbedCode = `<!-- Witzo Chat Widget -->
<witzo-chat
  id="witzoChat"
  api-url="${apiUrl}/api/v1/webhook"
  widget-key="${widget.widgetKey}"
></witzo-chat>
<script src="https://unpkg.com/@witzo-ai/chat-widget-embed" type="module"></script>`;

	const reactCode = `import { useEffect } from 'react';

function App() {
  useEffect(() => {
    // Load widget script
    const script = document.createElement('script');
    script.src = '${apiUrl}/api/v1/embed/${widget.widgetKey}.js';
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
          src="${apiUrl}/api/v1/embed/${widget.widgetKey}.js"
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
			icon: <HtmlIcon />,
			description: "Add to any HTML website using a single script tag.",
			code: singleScriptCode,
			color: "text-gray-900",
		},
		{
			id: "wordpress",
			name: "WordPress",
			icon: <WordPressIcon />,
			description: "Add to your theme's footer or use a Custom HTML widget.",
			code: `<!-- Add this to your theme's footer.php or use a Custom HTML widget -->
${singleScriptCode}

<!-- Or use a plugin like "Insert Headers and Footers" -->`,
			color: "text-[#21759B]",
		},
		{
			id: "shopify",
			name: "Shopify",
			icon: <ShopifyIcon />,
			description: "Install on Shopify store via theme settings or footer.",
			code: singleScriptCode,
			color: "text-[#95BF47]",
		},
		{
			id: "wix",
			name: "Wix",
			icon: <WixIcon />,
			description: "Add via Settings > Custom Code in your Wix Dashboard.",
			code: singleScriptCode,
			color: "text-black",
		},
		{
			id: "squarespace",
			name: "Squarespace",
			icon: <SquarespaceIcon />,
			description: "Add via Settings > Advanced > Code Injection.",
			code: singleScriptCode,
			color: "text-black",
		},
		{
			id: "react",
			name: "React",
			icon: <ReactIcon />,
			description: "For React applications (CRA, Vite, etc.)",
			code: reactCode,
			color: "text-[#61DAFB]",
		},
		{
			id: "nextjs",
			name: "Next.js",
			icon: <NextjsIcon />,
			description: "For Next.js 13+ (App Router) or Pages Router.",
			code: nextjsCode,
			color: "text-black",
		},
		{
			id: "manual",
			name: "Advanced",
			icon: (
				<div className="h-6 w-6 flex items-center justify-center font-bold text-xs ring-1 ring-inset ring-gray-200 rounded-sm">
					JS
				</div>
			),
			description: "Manual embed for full control over the widget element.",
			code: manualEmbedCode,
			color: "text-gray-600",
		},
	];

	return (
		<div className="w-full space-y-6">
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

			<div className="space-y-6">
				{/* Single Script (Recommended) */}
				<div className="space-y-3 mb-15 mt-10">
					<div className="flex items-center justify-between mb-6">
						<div>
							<h3 className="text-lg font-semibold text-gray-900 flex items-center">
								<Shield className="mr-2 h-5 w-5 text-purple-900" />
								Single Script
							</h3>
						</div>
						<span className="px-4 py-1 border border-green-700 text-green-700 text-xs font-extrabold rounded-full">
							EASIEST
						</span>
					</div>

					<div className="flex gap-2">
						<div className="flex-1">
							<Input
								readOnly
								value={singleScriptCode}
								variant="auth"
								className="font-mono bg-white text-sm h-12 border border-gray-200 shadow-none"
							/>
						</div>
						<Button
							onClick={() => handleCopy(singleScriptCode, "single-script")}
							className="h-12 px-6 bg-[#111111] hover:bg-[#222222] text-white"
						>
							{copiedTab === "single-script" ? <>Copied!</> : <>Copy Code</>}
						</Button>
					</div>
				</div>

				<div className="space-y-4">
					<h2 className="text-2xl font-semibold mb-6">
						<ShinyText text="Set Up Witzo on Your Platform" shineColor="#111111" color="#111111" />
					</h2>

					<div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4  gap-4">
						{platforms.map((platform) => (
							<Dialog key={platform.id}>
								<DialogTrigger asChild>
									<button className="flex flex-col items-center justify-center gap-4 px-6 py-8 bg-white border border-gray-200 shadow-xs hover:shadow-lg rounded-2xl transition-all group active:scale-95 ">
										<div className="transform group-hover:scale-110 transition-transform duration-300">
											{platform.icon}
										</div>
										<span className="font-semibold text-gray-900">{platform.name}</span>
									</button>
								</DialogTrigger>
								<DialogContent className="sm:max-w-[600px]">
									<DialogHeader>
										<div className="flex items-center gap-3 mb-2">
											<div className="p-2 bg-gray-100 rounded-lg">{platform.icon}</div>
											<DialogTitle>{platform.name} Integration</DialogTitle>
										</div>
										<DialogDescription>{platform.description}</DialogDescription>
									</DialogHeader>

									<div className="relative mt-4">
										<div className="bg-[#111111] rounded-xl p-5 font-mono text-xs overflow-x-auto max-h-[400px] text-gray-300">
											<pre className="whitespace-pre-wrap break-all leading-relaxed">{platform.code}</pre>
										</div>
										<Button
											onClick={() => handleCopy(platform.code, platform.id)}
											className="mt-4 w-full bg-[#111111] hover:bg-[#222222] text-white h-11"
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
	);
}
