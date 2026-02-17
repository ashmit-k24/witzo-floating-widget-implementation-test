"use client";

import { Button } from "@/components/ui/button";
import { useRegenerateWidget, useWidget, useWidgetAnalytics } from "@/providers/widget";
import {
	Activity,
	ArrowLeft,
	CheckCircle2,
	Copy,
	Download,
	ExternalLink,
	Eye,
	MessageCircle,
	RefreshCw,
	Shield,
	Sparkles,
} from "lucide-react";
import { useState } from "react";
import { toast } from "sonner";

interface Step3WidgetCodeProps {
	onBack?: () => void;
	onComplete?: () => void;
	mode?: "wizard" | "standalone";
}

export default function Step3WidgetCode({ onBack, onComplete, mode = "wizard" }: Step3WidgetCodeProps) {
	const { data: widget, isLoading } = useWidget();
	const { data: analytics } = useWidgetAnalytics();
	const { mutate: regenerateWidget, isPending: isRegenerating } = useRegenerateWidget();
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

	const handleDownload = (content: string, filename: string) => {
		const blob = new Blob([content], { type: "text/plain" });
		const url = URL.createObjectURL(blob);
		const a = document.createElement("a");
		a.href = url;
		a.download = filename;
		a.click();
		URL.revokeObjectURL(url);
		toast.success("File downloaded!");
	};

	const handleRegenerate = () => {
		if (window.confirm("Are you sure you want to regenerate your widget key? This will invalidate the old key.")) {
			regenerateWidget(undefined, {
				onSuccess: () => {
					toast.success("Widget key regenerated successfully!");
				},
				onError: (error) => {
					toast.error(error.message || "Failed to regenerate widget key");
				},
			});
		}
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

	const testUrl = `${apiUrl}/api/v1/embed/${widget.widgetKey}.js`;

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

			{/* Widget Info */}
			<div className="bg-gradient-to-br from-blue-50 to-purple-50 rounded-2xl shadow-lg p-6 border border-blue-200">
				<div className="flex items-start justify-between mb-4">
					<div>
						<h2 className="text-xl font-bold text-gray-900 flex items-center">
							<Sparkles className="mr-2 h-5 w-5 text-yellow-500" />
							{widget.widgetName}
						</h2>
						<p className="text-sm text-gray-600 mt-1">Widget Key: {widget.widgetKey}</p>
					</div>
					<Button
						onClick={handleRegenerate}
						disabled={isRegenerating}
						variant="outline"
						size="sm"
						className="border-blue-300 hover:bg-blue-50"
					>
						{isRegenerating ? (
							<>
								<RefreshCw className="mr-2 h-4 w-4 animate-spin" />
								Regenerating...
							</>
						) : (
							<>
								<RefreshCw className="mr-2 h-4 w-4" />
								Regenerate Key
							</>
						)}
					</Button>
				</div>

				{/* Quick Stats */}
				{analytics && (
					<div className="grid grid-cols-3 gap-4 mt-6">
						<div className="bg-white rounded-lg p-4 text-center">
							<Eye className="h-5 w-5 text-blue-600 mx-auto mb-2" />
							<p className="text-2xl font-bold text-gray-900">{analytics.totalViews || 0}</p>
							<p className="text-xs text-gray-600">Total Views</p>
						</div>
						<div className="bg-white rounded-lg p-4 text-center">
							<MessageCircle className="h-5 w-5 text-green-600 mx-auto mb-2" />
							<p className="text-2xl font-bold text-gray-900">{analytics.totalMessages || 0}</p>
							<p className="text-xs text-gray-600">Messages</p>
						</div>
						<div className="bg-white rounded-lg p-4 text-center">
							<Activity className="h-5 w-5 text-purple-600 mx-auto mb-2" />
							<p className="text-2xl font-bold text-gray-900">{analytics.uniqueVisitors || 0}</p>
							<p className="text-xs text-gray-600">Unique Visitors</p>
						</div>
					</div>
				)}
			</div>

			{/* Installation Tabs */}
			<div className="bg-white rounded-2xl shadow-lg border border-gray-200">
				<div className="border-b border-gray-200 p-4">
					<h2 className="text-xl font-bold text-gray-900">Installation Code</h2>
					<p className="text-sm text-gray-600 mt-1">Choose your preferred installation method</p>
				</div>

				<div className="p-6 space-y-6">
					{/* Single Script (Recommended) */}
					<div className="border border-green-200 rounded-lg bg-green-50/50 p-6">
						<div className="flex items-start justify-between mb-4">
							<div>
								<h3 className="font-bold text-gray-900 flex items-center">
									<Shield className="mr-2 h-5 w-5 text-green-600" />
									Single Script (Recommended)
								</h3>
								<p className="text-sm text-gray-600 mt-1">The easiest way to add the widget - just one line of code!</p>
							</div>
							<span className="px-3 py-1 bg-green-600 text-white text-xs font-bold rounded-full">EASIEST</span>
						</div>

						<div className="bg-gray-900 rounded-lg p-4 font-mono text-sm overflow-x-auto">
							<pre className="text-green-400">{singleScriptCode}</pre>
						</div>

						<div className="flex gap-2 mt-4">
							<Button
								onClick={() => handleCopy(singleScriptCode, "single-script")}
								className="bg-green-600 hover:bg-green-700 text-white"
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
							<Button onClick={() => handleDownload(singleScriptCode, "witzo-widget.html")} variant="outline">
								<Download className="mr-2 h-4 w-4" />
								Download
							</Button>
							<Button onClick={() => window.open(testUrl, "_blank")} variant="outline">
								<ExternalLink className="mr-2 h-4 w-4" />
								Test Script
							</Button>
						</div>
					</div>

					{/* React */}
					<div className="border border-gray-200 rounded-lg p-6">
						<h3 className="font-bold text-gray-900 mb-2">React Integration</h3>
						<p className="text-sm text-gray-600 mb-4">For React applications (Create React App, Vite, etc.)</p>

						<div className="bg-gray-900 rounded-lg p-4 font-mono text-sm overflow-x-auto max-h-80">
							<pre className="text-blue-400">{reactCode}</pre>
						</div>

						<div className="flex gap-2 mt-4">
							<Button onClick={() => handleCopy(reactCode, "react")} variant="outline">
								{copiedTab === "react" ? (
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
							<Button onClick={() => handleDownload(reactCode, "witzo-widget-react.jsx")} variant="outline">
								<Download className="mr-2 h-4 w-4" />
								Download
							</Button>
						</div>
					</div>

					{/* Next.js */}
					<div className="border border-gray-200 rounded-lg p-6">
						<h3 className="font-bold text-gray-900 mb-2">Next.js Integration</h3>
						<p className="text-sm text-gray-600 mb-4">For Next.js 13+ (App Router) or Pages Router</p>

						<div className="bg-gray-900 rounded-lg p-4 font-mono text-sm overflow-x-auto max-h-80">
							<pre className="text-purple-400">{nextjsCode}</pre>
						</div>

						<div className="flex gap-2 mt-4">
							<Button onClick={() => handleCopy(nextjsCode, "nextjs")} variant="outline">
								{copiedTab === "nextjs" ? (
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
							<Button onClick={() => handleDownload(nextjsCode, "witzo-widget-nextjs.tsx")} variant="outline">
								<Download className="mr-2 h-4 w-4" />
								Download
							</Button>
						</div>
					</div>

					{/* WordPress */}
					<div className="border border-gray-200 rounded-lg p-6">
						<h3 className="font-bold text-gray-900 mb-2">WordPress Integration</h3>
						<p className="text-sm text-gray-600 mb-4">Add to your theme&apos;s footer or use a Custom HTML widget</p>

						<div className="bg-gray-900 rounded-lg p-4 font-mono text-sm overflow-x-auto">
							<pre className="text-orange-400">{wordpressCode}</pre>
						</div>

						<div className="flex gap-2 mt-4">
							<Button onClick={() => handleCopy(wordpressCode, "wordpress")} variant="outline">
								{copiedTab === "wordpress" ? (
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
							<Button onClick={() => handleDownload(wordpressCode, "witzo-widget-wordpress.html")} variant="outline">
								<Download className="mr-2 h-4 w-4" />
								Download
							</Button>
						</div>
					</div>

					{/* Manual Embed (Advanced) */}
					<details className="border border-gray-200 rounded-lg">
						<summary className="p-6 cursor-pointer font-bold text-gray-900 hover:bg-gray-50">
							Manual Embed (Advanced) - Click to expand
						</summary>
						<div className="px-6 pb-6">
							<p className="text-sm text-gray-600 mb-4">
								For advanced users who want full control over the widget element
							</p>

							<div className="bg-gray-900 rounded-lg p-4 font-mono text-sm overflow-x-auto">
								<pre className="text-cyan-400">{manualEmbedCode}</pre>
							</div>

							<div className="flex gap-2 mt-4">
								<Button onClick={() => handleCopy(manualEmbedCode, "manual")} variant="outline">
									{copiedTab === "manual" ? (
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
								<Button onClick={() => handleDownload(manualEmbedCode, "witzo-widget-manual.html")} variant="outline">
									<Download className="mr-2 h-4 w-4" />
									Download
								</Button>
							</div>
						</div>
					</details>
				</div>
			</div>

			{/* Next Steps */}
			<div className="bg-blue-50 rounded-2xl shadow-lg p-6 border border-blue-200">
				<h2 className="text-xl font-bold text-gray-900 mb-4">Next Steps</h2>
				<div className="space-y-3">
					<div className="flex items-start gap-3">
						<div className="flex-shrink-0 w-6 h-6 bg-blue-600 text-white rounded-full flex items-center justify-center text-sm font-bold">
							1
						</div>
						<div>
							<p className="font-medium text-gray-900">Copy the installation code</p>
							<p className="text-sm text-gray-600">Choose the method that works best for your website</p>
						</div>
					</div>
					<div className="flex items-start gap-3">
						<div className="flex-shrink-0 w-6 h-6 bg-blue-600 text-white rounded-full flex items-center justify-center text-sm font-bold">
							2
						</div>
						<div>
							<p className="font-medium text-gray-900">Add it to your website</p>
							<p className="text-sm text-gray-600">
								Paste the code before the closing &lt;/body&gt; tag or in your layout file
							</p>
						</div>
					</div>
					<div className="flex items-start gap-3">
						<div className="flex-shrink-0 w-6 h-6 bg-blue-600 text-white rounded-full flex items-center justify-center text-sm font-bold">
							3
						</div>
						<div>
							<p className="font-medium text-gray-900">Test your widget</p>
							<p className="text-sm text-gray-600">Visit your website and start chatting!</p>
						</div>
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
