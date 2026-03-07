"use client";

import { Code2, ClipboardCheck } from "lucide-react";
import { Button } from "@/components/ui/button";
import BrowserFrame from "./BrowserFrame";

const EmbedCodeMock = () => (
	<BrowserFrame title="Integration - Embed Code">
		<div className="flex flex-col gap-6 p-2">
			<div className="space-y-2">
				<h4 className="text-sm font-bold text-gray-800 flex items-center gap-2">
					<Code2 className="w-4 h-4 text-violet-600" />
					JavaScript Snippet
				</h4>
				<p className="text-xs text-gray-500">
					Copy this code and paste it before the{" "}
					<code className="text-[10px] bg-gray-100 px-1 py-0.5 rounded text-violet-600">{`</body>`}</code> tag.
				</p>
			</div>
			<div className="relative group">
				<pre className="bg-slate-900 rounded-2xl p-6 text-[11px] font-mono text-indigo-200 overflow-x-auto border border-slate-800/50 shadow-inner">
					<code className="block leading-relaxed">
						{`<script type="text/javascript">\n`}
						{`  window.WITZO_ID = 'wtz-8829-ax91';\n`}
						{`  (function(){\n`}
						{`    var s=document.createElement('script');\n`}
						{`    s.src='https://cdn.witzo.ai/widget.js';\n`}
						{`    s.async=true;\n`}
						{`    document.body.appendChild(s);\n`}
						{`  })();\n`}
						{`</script>`}
					</code>
				</pre>
				<div className="absolute top-4 right-4 group-hover:opacity-100 transition-opacity">
					<Button
						variant="outline"
						className="h-8 bg-slate-800 border-slate-700 text-white text-xs gap-1.5 hover:bg-slate-700 hover:text-white rounded-lg"
					>
						<ClipboardCheck className="w-3.5 h-3.5" /> Copy Code
					</Button>
				</div>
			</div>
			<div className="grid grid-cols-3 gap-3">
				{["WordPress", "Shopify", "React"].map((platform) => (
					<div
						key={platform}
						className="p-3 rounded-xl border border-gray-100 bg-gray-100 flex flex-col items-center gap-2"
					>
						<div className="w-6 h-6 rounded-full bg-white shadow-sm border border-gray-100" />
						<span className="text-[12px] text-[#0f172a]">{platform} Guide</span>
					</div>
				))}
			</div>
		</div>
	</BrowserFrame>
);

export default EmbedCodeMock;
