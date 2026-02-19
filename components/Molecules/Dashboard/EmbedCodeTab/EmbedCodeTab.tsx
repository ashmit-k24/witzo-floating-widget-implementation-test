"use client";

import ShinyText from "@/components/ShinyText";
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion";
import { Button } from "@/components/ui/button";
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

interface Step3WidgetCodeProps {
	onBack?: () => void;
	onComplete?: () => void;
	mode?: "wizard" | "standalone";
}

export default function EmbedCodeTab({ onBack, onComplete, mode = "wizard" }: Step3WidgetCodeProps) {
	const { data: widget, isLoading } = useWidget();
	// const { data: analytics } = useWidgetAnalytics();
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

	const wordpressCode = `<!-- Add this to your theme's footer.php or use a Custom HTML widget -->
${singleScriptCode}

<!-- Or use a plugin like "Insert Headers and Footers" -->`;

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

			{/* Installation Tabs */}
			<div className="space-y-6">
				{/* Single Script (Recommended) */}
				<div className="space-y-3 mb-30 mt-10">
					<div className="flex items-center justify-between mb-6">
						<div>
							<h3 className="text-lg font-semibold text-gray-900 flex items-center">
								<Shield className="mr-2 h-5 w-5 text-purple-900" />
								Single Script (Recommended)
							</h3>
						</div>
						<span className="px-3 py-1 bg-green-100 text-green-700 text-xs font-bold rounded-full">EASIEST</span>
					</div>

					<div className="flex gap-2">
						<div className="flex-1">
							<Input readOnly value={singleScriptCode} variant="auth" className="font-mono bg-white text-sm h-12" />
						</div>
						<Button
							onClick={() => handleCopy(singleScriptCode, "single-script")}
							className="h-12 px-6 bg-[#111111] hover:bg-[#222222] text-white"
						>
							{copiedTab === "single-script" ? <>Copied!</> : <>Copy Code</>}
						</Button>
					</div>
				</div>

				<h2 className="text-3xl font-semibold">
					<ShinyText text="Guidelines" shineColor="#111111" color="#111111" />
				</h2>

				{/* Other methods (Accordion) */}
				<Accordion type="single" collapsible className="w-full">
					{/* React */}
					<AccordionItem value="react" className="border-none">
						<AccordionTrigger className="hover:no-underline py-4 text-gray-700 font-semibold group">
							<div className="flex items-center gap-3">
								<ReactIcon />
								<span>React Integration</span>
							</div>
						</AccordionTrigger>
						<AccordionContent className="pt-2 pb-6">
							<p className="text-sm text-gray-600 mb-4 font-normal">
								For React applications (Create React App, Vite, etc.)
							</p>
							<div className="bg-gray-900 rounded-lg p-4 font-mono text-xs overflow-x-auto max-h-80 relative group">
								<pre className="text-blue-400">{reactCode}</pre>
								<Button
									onClick={() => handleCopy(reactCode, "react")}
									variant="secondary"
									size="sm"
									className="absolute top-4 right-4 bg-white/10 hover:bg-white/20 text-white border-none opacity-0 group-hover:opacity-100 transition-opacity"
								>
									{copiedTab === "react" ? "Copied!" : "Copy"}
								</Button>
							</div>
						</AccordionContent>
					</AccordionItem>

					{/* Next.js */}
					<AccordionItem value="nextjs" className="border-none">
						<AccordionTrigger className="hover:no-underline py-4 text-gray-700 font-semibold group">
							<div className="flex items-center gap-3">
								<NextjsIcon />
								<span>Next.js Integration</span>
							</div>
						</AccordionTrigger>
						<AccordionContent className="pt-2 pb-6">
							<p className="text-sm text-gray-600 mb-4 font-normal">For Next.js 13+ (App Router) or Pages Router</p>
							<div className="bg-gray-900 rounded-lg p-4 font-mono text-xs overflow-x-auto max-h-80 relative group">
								<pre className="text-purple-400">{nextjsCode}</pre>
								<Button
									onClick={() => handleCopy(nextjsCode, "nextjs")}
									variant="secondary"
									size="sm"
									className="absolute top-4 right-4 bg-white/10 hover:bg-white/20 text-white border-none opacity-0 group-hover:opacity-100 transition-opacity"
								>
									{copiedTab === "nextjs" ? "Copied!" : "Copy"}
								</Button>
							</div>
						</AccordionContent>
					</AccordionItem>

					{/* WordPress */}
					<AccordionItem value="wordpress" className="border-none">
						<AccordionTrigger className="hover:no-underline py-4 text-gray-700 font-semibold group">
							<div className="flex items-center gap-3">
								<WordPressIcon />
								<span>WordPress Integration</span>
							</div>
						</AccordionTrigger>
						<AccordionContent className="pt-2 pb-6">
							<p className="text-sm text-gray-600 mb-4 font-normal">
								Add to your theme&apos;s footer or use a Custom HTML widget
							</p>
							<div className="bg-gray-900 rounded-lg p-4 font-mono text-xs overflow-x-auto relative group">
								<pre className="text-orange-400">{wordpressCode}</pre>
								<Button
									onClick={() => handleCopy(wordpressCode, "wordpress")}
									variant="secondary"
									size="sm"
									className="absolute top-4 right-4 bg-white/10 hover:bg-white/20 text-white border-none opacity-0 group-hover:opacity-100 transition-opacity"
								>
									{copiedTab === "wordpress" ? "Copied!" : "Copy"}
								</Button>
							</div>
						</AccordionContent>
					</AccordionItem>

					{/* Manual */}
					<AccordionItem value="manual" className="border-none">
						<AccordionTrigger className="hover:no-underline py-4 text-gray-700 font-semibold">
							Manual Embed (Advanced)
						</AccordionTrigger>
						<AccordionContent className="pt-2 pb-6">
							<p className="text-sm text-gray-600 mb-4 font-normal">
								For advanced users who want full control over the widget element
							</p>
							<div className="bg-gray-900 rounded-lg p-4 font-mono text-xs overflow-x-auto relative group">
								<pre className="text-cyan-400">{manualEmbedCode}</pre>
								<Button
									onClick={() => handleCopy(manualEmbedCode, "manual")}
									variant="secondary"
									size="sm"
									className="absolute top-4 right-4 bg-white/10 hover:bg-white/20 text-white border-none opacity-0 group-hover:opacity-100 transition-opacity"
								>
									{copiedTab === "manual" ? "Copied!" : "Copy"}
								</Button>
							</div>
						</AccordionContent>
					</AccordionItem>
				</Accordion>
			</div>

			{/* Next Steps */}
			<div className="pt-8 border-t border-gray-100">
				<h2 className="text-xl font-bold text-gray-900 mb-6">Next Steps</h2>
				<div className="grid grid-cols-1 md:grid-cols-3 gap-6">
					<div className="space-y-2">
						<div className="w-8 h-8 bg-black text-white rounded-full flex items-center justify-center text-sm font-bold">
							1
						</div>
						<p className="font-semibold text-gray-900">Copy code</p>
						<p className="text-sm text-gray-500">Choose your method and copy the script</p>
					</div>
					<div className="space-y-2">
						<div className="w-8 h-8 bg-black text-white rounded-full flex items-center justify-center text-sm font-bold">
							2
						</div>
						<p className="font-semibold text-gray-900">Paste in body</p>
						<p className="text-sm text-gray-500">Add it before the closing &lt;/body&gt; tag</p>
					</div>
					<div className="space-y-2">
						<div className="w-8 h-8 bg-black text-white rounded-full flex items-center justify-center text-sm font-bold">
							3
						</div>
						<p className="font-semibold text-gray-900">You&apos;re live!</p>
						<p className="text-sm text-gray-500">Visit your site and witness the magic</p>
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
