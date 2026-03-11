"use client";

import React from "react";
import { motion } from "framer-motion";
import {
	Settings,
	Palette,
	User,
	Image as ImageIcon,
	MessageSquare,
	Move,
	CheckCircle2,
	AlertCircle,
	ArrowRight,
	Info,
	HelpCircle,
} from "lucide-react";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";

const fadeInUp = {
	initial: { opacity: 0, y: 10 },
	whileInView: { opacity: 1, y: 0 },
	viewport: { once: true },
	transition: { duration: 0.4 },
};

const CustomizeWidget = () => {
	const stepIconClass = "text-black shrink-0";

	return (
		<div className="help-content-rendered max-w-[1100px] mx-auto pb-32 text-left overflow-hidden">
			{/* Page Hero */}
			<motion.div {...fadeInUp} className="border-b border-gray-200 md:pb-6 mb-8">
				<h1 className="section-title-h1">Customize Your Chat Widget</h1>
				<p className="text-gray-600 text-lg mt-4 font-medium !mb-0">
					Update your widget’s appearance, identity, and positioning before going live.
				</p>
			</motion.div>

			{/* Overview */}
			<motion.section {...fadeInUp} className="section-space">
				<h2 className="text-xl font-bold text-black mb-6 flex items-center gap-2">Overview</h2>
				<p className="text-gray-700 text-lg leading-relaxed">
					You control how your chat widget looks and feels from the{" "}
					<span className="font-bold text-black">Widget Customization</span> section in your dashboard. Changes apply to
					the selected widget and reflect instantly in the preview panel.
				</p>
			</motion.section>

			{/* Change Widget Color */}
			<motion.section {...fadeInUp} className="section-space">
				<h2 className="text-xl font-bold text-black mb-6 flex items-center gap-2">
					<Palette size={22} className="text-black" />
					Change Widget Color
				</h2>
				<div className="border border-gray-200/90 rounded-xl overflow-hidden mb-6">
					<Table>
						<TableHeader className="bg-gray-50">
							<TableRow>
								<TableHead className="w-[80px] text-black font-bold px-6 py-4">Step</TableHead>
								<TableHead className="text-black font-bold px-6 py-4">Action</TableHead>
							</TableRow>
						</TableHeader>
						<TableBody>
							{[
								{ step: "1", text: "Go to Dashboard → Widget Customization." },
								{ step: "2", text: "Locate the Primary Color or theme color setting." },
								{ step: "3", text: "Select your preferred color." },
								{ step: "4", text: "Click Save Changes." },
							].map((item, i) => (
								<TableRow key={i} className="hover:bg-gray-50/50 transition-colors">
									<TableCell className="font-bold text-black px-6 py-5">{item.step}</TableCell>
									<TableCell className="text-gray-700 font-medium px-6 py-5">{item.text}</TableCell>
								</TableRow>
							))}
						</TableBody>
					</Table>
				</div>
				<p className="text-gray-600 italic !mb-0 px-2 font-medium">The preview updates immediately after saving.</p>
				<div className="mt-8 p-4 bg-blue-50 border border-blue-200 rounded-xl flex items-start gap-4">
					<HelpCircle size={20} className="text-blue-600 shrink-0 mt-1" />
					<p className="text-sm text-blue-700 !mb-0">
						<span className="font-bold block mb-1">SCREENSHOT SUGGESTION:</span>
						Widget Customization screen showing color picker and live preview panel side by side.
						<span className="block mt-2 text-blue-500 font-medium text-xs uppercase tracking-wider">
							(Alt text: &quot;Color picker in Widget Customization with live preview of chat widget&quot;)
						</span>
					</p>
				</div>
			</motion.section>

			{/* Change Assistant Name */}
			<motion.section {...fadeInUp} className="section-space">
				<h2 className="text-xl font-bold text-black mb-6 flex items-center gap-2">
					<User size={22} className="text-black" />
					Change Assistant Name
				</h2>
				<div className="border border-gray-200/90 rounded-xl overflow-hidden mb-6">
					<Table>
						<TableHeader className="bg-gray-50">
							<TableRow>
								<TableHead className="w-[80px] text-black font-bold px-6 py-4">Step</TableHead>
								<TableHead className="text-black font-bold px-6 py-4">Action</TableHead>
							</TableRow>
						</TableHeader>
						<TableBody>
							{[
								{ step: "1", text: "Go to Dashboard → Widget Customization." },
								{ step: "2", text: "Find the Assistant Name or title field." },
								{ step: "3", text: "Enter your preferred assistant name." },
								{ step: "4", text: "Click Save Changes." },
							].map((item, i) => (
								<TableRow key={i} className="hover:bg-gray-50/50 transition-colors">
									<TableCell className="font-bold text-black px-6 py-5">{item.step}</TableCell>
									<TableCell className="text-gray-700 font-medium px-6 py-5">{item.text}</TableCell>
								</TableRow>
							))}
						</TableBody>
					</Table>
				</div>
				<p className="text-gray-600 italic !mb-0 px-2 font-medium">The updated name appears in the widget header.</p>
				<div className="mt-8 p-4 bg-blue-50 border border-blue-200 rounded-xl flex items-start gap-4">
					<HelpCircle size={20} className="text-blue-600 shrink-0 mt-1" />
					<p className="text-sm text-blue-700 !mb-0">
						<span className="font-bold block mb-1">SCREENSHOT SUGGESTION:</span>
						Assistant name field highlighted in Widget Customization panel.
						<span className="block mt-2 text-blue-500 font-medium text-xs uppercase tracking-wider">
							(Alt text: &quot;Assistant name field in widget settings&quot;)
						</span>
					</p>
				</div>
			</motion.section>

			{/* Upload Logo via URL */}
			<motion.section {...fadeInUp} className="section-space">
				<h2 className="text-xl font-bold text-black mb-4 flex items-center gap-2">
					<ImageIcon size={22} className="text-black" />
					Upload Logo via URL
				</h2>
				<p className="text-gray-700 text-lg mb-6">The widget currently supports logo insertion using an image URL.</p>
				<div className="border border-gray-200/90 rounded-xl overflow-hidden mb-8">
					<Table>
						<TableHeader className="bg-gray-50">
							<TableRow>
								<TableHead className="w-[80px] text-black font-bold px-6 py-4">Step</TableHead>
								<TableHead className="text-black font-bold px-6 py-4">Action</TableHead>
							</TableRow>
						</TableHeader>
						<TableBody>
							{[
								{ step: "1", text: "Go to Dashboard → Widget Customization." },
								{ step: "2", text: "Locate the Logo URL field." },
								{ step: "3", text: "Paste your publicly accessible image URL." },
								{ step: "4", text: "Click Save Changes." },
							].map((item, i) => (
								<TableRow key={i} className="hover:bg-gray-50/50 transition-colors">
									<TableCell className="font-bold text-black px-6 py-5">{item.step}</TableCell>
									<TableCell className="text-gray-700 font-medium px-6 py-5">{item.text}</TableCell>
								</TableRow>
							))}
						</TableBody>
					</Table>
				</div>
				<div className="p-2 border-l-4 border-black bg-gray-50 rounded-r-lg">
					<p className="text-gray-700 italic !mb-0 px-4 font-medium">The logo will display in the widget header.</p>
				</div>
				<div className="mt-8 flex gap-4 items-start bg-amber-50 p-6 border-l-4 border-amber-600 rounded-r-xl">
					<AlertCircle size={24} className="text-amber-600 shrink-0" />
					<div className="space-y-4">
						<p className="text-black font-bold text-lg !mb-0">Important:</p>
						<div className="space-y-3">
							<div className="flex gap-4 items-center">
								<div className="w-1.5 h-1.5 rounded-full bg-black shrink-0" />
								<p className="text-gray-700 font-medium !mb-0">
									The image must be publicly accessible and served over HTTPS.
								</p>
							</div>
							<div className="flex gap-4 items-center">
								<div className="w-1.5 h-1.5 rounded-full bg-black shrink-0" />
								<p className="text-gray-700 font-medium !mb-0">
									Binary file uploads are not available in this step. Only image URLs are supported.
								</p>
							</div>
						</div>
					</div>
				</div>
			</motion.section>

			{/* Edit Welcome Message */}
			<motion.section {...fadeInUp} className="section-space">
				<h2 className="text-xl font-bold text-black mb-6 flex items-center gap-2">
					<MessageSquare size={22} className="text-black" />
					Edit Welcome Message
				</h2>
				<div className="border border-gray-200/90 rounded-xl overflow-hidden mb-6">
					<Table>
						<TableHeader className="bg-gray-50">
							<TableRow>
								<TableHead className="w-[80px] text-black font-bold px-6 py-4">Step</TableHead>
								<TableHead className="text-black font-bold px-6 py-4">Action</TableHead>
							</TableRow>
						</TableHeader>
						<TableBody>
							{[
								{ step: "1", text: "Go to Dashboard → Widget Customization." },
								{ step: "2", text: "Locate the Welcome Message field." },
								{ step: "3", text: "Edit the greeting text." },
								{ step: "4", text: "Click Save Changes." },
							].map((item, i) => (
								<TableRow key={i} className="hover:bg-gray-50/50 transition-colors">
									<TableCell className="font-bold text-black px-6 py-5">{item.step}</TableCell>
									<TableCell className="text-gray-700 font-medium px-6 py-5">{item.text}</TableCell>
								</TableRow>
							))}
						</TableBody>
					</Table>
				</div>
				<div className="space-y-4">
					<p className="text-gray-600 italic !mb-3 px-2 font-medium">
						The preview reflects your new message instantly.
					</p>
					<div className="p-4 bg-emerald-50 border border-emerald-100 rounded-xl flex items-center gap-3">
						<CheckCircle2 size={18} className="text-emerald-600 shrink-0" />
						<p className="text-emerald-900 font-bold text-sm !mb-0">
							Keep the message short and clear. Avoid long paragraphs.
						</p>
					</div>
				</div>
			</motion.section>

			{/* Change Widget Position */}
			<motion.section {...fadeInUp} className="section-space">
				<h2 className="text-xl font-bold text-black mb-6 flex items-center gap-2">
					<Move size={22} className="text-black" />
					Change Widget Position
				</h2>
				<div className="border border-gray-200/90 rounded-xl overflow-hidden mb-6">
					<Table>
						<TableHeader className="bg-gray-50">
							<TableRow>
								<TableHead className="w-[80px] text-black font-bold px-6 py-4">Step</TableHead>
								<TableHead className="text-black font-bold px-6 py-4">Action</TableHead>
							</TableRow>
						</TableHeader>
						<TableBody>
							{[
								{ step: "1", text: "Go to Dashboard → Widget Customization." },
								{ step: "2", text: "Locate the Position setting." },
								{ step: "3", text: "Choose Left or Right alignment." },
								{ step: "4", text: "Click Save Changes." },
							].map((item, i) => (
								<TableRow key={i} className="hover:bg-gray-50/50 transition-colors">
									<TableCell className="font-bold text-black px-6 py-5">{item.step}</TableCell>
									<TableCell className="text-gray-700 font-medium px-6 py-5">{item.text}</TableCell>
								</TableRow>
							))}
						</TableBody>
					</Table>
				</div>
				<div className="p-5 bg-gray-50 border-l-4 border-black rounded-r-lg">
					<div className="flex gap-4 items-center">
						<Info size={20} className="text-black shrink-0" />
						<p className="text-black font-bold !mb-0 text-lg italic">
							Position changes apply globally wherever the widget script is embedded.
						</p>
					</div>
				</div>
			</motion.section>

			{/* Related Articles */}
			<motion.section {...fadeInUp} className="border-t border-gray-200 pt-12 mt-12">
				<h3 className="text-lg font-bold text-black">Related Documentation</h3>
				<div className="grid md:grid-cols-3 gap-4 mt-6">
					{[
						{ title: "Dashboard Overview", slug: "overview" },
						{ title: "Previewing the Widget", slug: "preview-widget" },
						{ title: "Advanced Settings", slug: "advanced" },
					].map((article, i) => (
						<a
							key={i}
							href={`/help/${article.slug}`}
							className="p-5 border border-gray-200/90 rounded-xl hover:bg-gray-50 transition-all cursor-pointer group min-h-30 flex flex-col justify-between hover:shadow-gray-200/50 shadow-sm shadow-transparent"
						>
							<h4 className="text-sm text-gray-900 group-hover:text-black font-bold transition-colors">
								{article.title}
							</h4>
							<div className="flex items-center gap-1 text-[10px] font-bold text-gray-500 uppercase tracking-widest mt-auto group-hover:text-black transition-colors">
								View Guide <ArrowRight size={12} className="group-hover:translate-x-1 transition-transform" />
							</div>
						</a>
					))}
				</div>
			</motion.section>
		</div>
	);
};

export default CustomizeWidget;
