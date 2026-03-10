import React from "react";
import {
	Globe,
	Database,
	Shield,
	FileText,
	Layers,
	CheckCircle2,
	XCircle,
	ArrowRight,
	ExternalLink,
} from "lucide-react";

interface ProcessCardProps {
	icon: React.ReactNode;
	title: string;
	desc: string;
}

interface StepProps {
	number: number;
	title: string;
	description: string;
	isLast: boolean;
}

const AddWebsite: React.FC = () => {
	return (
		<div className="max-w-[1100px] mx-auto pb-32 px-6 bg-white text-slate-900">
			{/* HEADER */}
			<header className=" space-y-6">
				<h1 className="section-title-h1">Add Your Website for Training</h1>

				<p className="max-w-2xl leading-relaxed">
					Connect Witzo to your website. Our crawler will index your content to provide accurate, real-time AI responses
					based on your brand&apos;s data.
				</p>
			</header>

			{/* OVERVIEW */}
			<section className="section-space">
				<div className="border border-slate-100 rounded-3xl p-10 shadow-sm">
					<div className="flex flex-col md:flex-row gap-10 items-center">
						<div className="p-4 bg-indigo-50 rounded-2xl text-indigo-600">
							<Database size={32} />
						</div>

						<div className="space-y-3">
							<h2>How Witzo Learns</h2>

							<p className="max-w-[600px] leading-relaxed">
								Website scraping is the backbone of your AI’s knowledge. We convert your site pages into{" "}
								<span>&quot;knowledge chunks&quot;</span> that the AI can reference instantly.
							</p>
						</div>
					</div>
				</div>
			</section>

			{/* STEPS */}
			<section className="section-space space-y-10">
				<h2>Setup Guide</h2>

				<div className="grid lg:grid-cols-2 gap-20 items-start pt-6">
					<div className="space-y-2">
						<StepItem
							number={1}
							title="Navigate to Dashboard"
							description="Open your project settings and find 'Data Sources'."
							isLast={false}
						/>

						<StepItem
							number={2}
							title="Initialize Connection"
							description="Click the 'Add URL' button."
							isLast={false}
						/>

						<StepItem
							number={3}
							title="Input Homepage URL"
							description="Enter your primary domain (example: https://yoursite.com)."
							isLast={false}
						/>

						<StepItem
							number={4}
							title="Configure & Save"
							description="Adjust crawl settings and click Save."
							isLast={false}
						/>

						<StepItem
							number={5}
							title="Training Starts"
							description="Witzo begins indexing your website content."
							isLast={true}
						/>
					</div>

					{/* PREVIEW */}
					<div className="bg-slate-50 rounded-2xl border border-slate-100 p-4 shadow-sm">
						<div className="bg-white rounded-xl border border-slate-100 overflow-hidden shadow-sm">
							<div className="bg-slate-50 border-b border-slate-100 p-3 flex gap-1.5">
								<div className="w-2 h-2 rounded-full bg-slate-200"></div>
								<div className="w-2 h-2 rounded-full bg-slate-200"></div>
								<div className="w-2 h-2 rounded-full bg-slate-200"></div>
							</div>

							<div className="p-16 aspect-video flex flex-col items-center justify-center text-center gap-4">
								<div className="w-14 h-14 bg-indigo-50 rounded-full flex items-center justify-center text-indigo-600">
									<ExternalLink size={24} />
								</div>

								<p>Live preview</p>
							</div>
						</div>
					</div>
				</div>
			</section>

			{/* EXTRACTION PROCESS */}
			<section className="section-space space-y-10">
				<h2>The Extraction Process</h2>

				<div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
					<ProcessCard icon={<Globe size={20} />} title="Discovery" desc="Spidering internal links to map your site." />

					<ProcessCard
						icon={<FileText size={20} />}
						title="Extraction"
						desc="Stripping HTML to identify useful content."
					/>

					<ProcessCard icon={<Layers size={20} />} title="Chunking" desc="Splitting content into AI readable blocks." />

					<ProcessCard
						icon={<Database size={20} />}
						title="Vectorizing"
						desc="Storing content in a secure vector database."
					/>
				</div>
			</section>

			{/* COVERAGE */}
			<section className="section-space grid md:grid-cols-2 gap-8">
				<div className="p-10 rounded-3xl border border-slate-100 shadow-sm space-y-8">
					<h3 className="flex items-center gap-2">
						<CheckCircle2 size={18} className="text-emerald-500" />
						Included
					</h3>

					<ul className="space-y-5">
						{["Public HTML Pages", "Blog & Documentation", "Product Catalogs", "FAQ Sections"].map((item) => (
							<li key={item} className="flex items-center gap-3">
								<div className="w-1.5 h-1.5 rounded-full bg-emerald-500"></div>
								{item}
							</li>
						))}
					</ul>
				</div>

				<div className="p-10 rounded-3xl border border-slate-100 shadow-sm space-y-8">
					<h3 className="flex items-center gap-2">
						<XCircle size={18} className="text-rose-400" />
						Excluded
					</h3>

					<ul className="space-y-5">
						{["Password Protected Pages", "Admin Dashboards", "Media Files", "robots.txt blocked pages"].map((item) => (
							<li key={item} className="flex items-center gap-3">
								<div className="w-1.5 h-1.5 rounded-full bg-rose-400"></div>
								{item}
							</li>
						))}
					</ul>
				</div>
			</section>

			{/* PLAN TABLE */}
			<section className="section-space space-y-4">
				<h2>Crawl Capacity</h2>

				<div className="overflow-hidden border border-slate-100 rounded-2xl shadow-sm">
					<table className="w-full text-left border-collapse">
						<thead>
							<tr className="bg-slate-50 border-b border-slate-100">
								<th className="p-5">Plan</th>
								<th className="p-5">Quota</th>
								<th className="p-5">Use Case</th>
							</tr>
						</thead>

						<tbody className="divide-y divide-slate-50">
							{[
								{ p: "Free", l: "15 Pages", u: "Personal" },
								{ p: "Basic", l: "30 Pages", u: "Startup" },
								{ p: "Standard", l: "100 Pages", u: "Growth" },
								{ p: "Enterprise", l: "Unlimited", u: "Global" },
							].map((row, i) => (
								<tr key={i} className="hover:bg-slate-50">
									<td className="p-5">{row.p}</td>
									<td className="p-5">
										<span className="px-2 py-0.5 rounded-md bg-slate-50 border border-slate-100">{row.l}</span>
									</td>
									<td className="p-5">{row.u}</td>
								</tr>
							))}
						</tbody>
					</table>
				</div>
			</section>

			{/* SECURITY */}
			<div className="section-space p-6 bg-indigo-50 rounded-2xl border border-indigo-100 shadow-sm flex gap-4">
				<Shield className="text-indigo-500 shrink-0" size={24} />

				<div className="space-y-1">
					<h4>Security & Privacy</h4>

					<p>
						Witzo only indexes publicly accessible content. Pages marked with
						<code className="text-indigo-600 bg-indigo-100 px-1.5 py-0.5 rounded ml-1">noindex</code>
						will be ignored.
					</p>
				</div>
			</div>

			{/* RELATED */}
			<section className="section-space">
				<div className="grid md:grid-cols-3 gap-6">
					{["Managing Data Sources", "Upload Documents", "Retraining Knowledge"].map((item) => (
						<a
							key={item}
							href="#"
							className="group p-6 border border-slate-100 rounded-2xl shadow-sm flex items-center justify-between"
						>
							<span>{item}</span>
							<ArrowRight size={16} />
						</a>
					))}
				</div>
			</section>
		</div>
	);
};

const StepItem: React.FC<StepProps> = ({ number, title, description, isLast }) => (
	<div className="flex gap-6 pb-12 last:pb-0 relative">
		{!isLast && <div className="absolute left-[15px] top-8 bottom-0 w-[1px] bg-slate-300"></div>}

		<div className="z-10 w-8 h-8 rounded-lg bg-white border border-slate-300 shadow-sm flex items-center justify-center">
			{number}
		</div>

		<div className="flex-1 space-y-1">
			<h3>{title}</h3>
			<p>{description}</p>
		</div>
	</div>
);

const ProcessCard: React.FC<ProcessCardProps> = ({ icon, title, desc }) => (
	<div className="p-6 border border-slate-100 rounded-2xl shadow-sm space-y-2">
		<div className="w-10 h-10 rounded-xl bg-slate-50 flex items-center justify-center">{icon}</div>

		<h4>{title}</h4>
		<p>{desc}</p>
	</div>
);

export default AddWebsite;
