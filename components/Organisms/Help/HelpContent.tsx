import { HelpPage } from "@/data/content/Help/helpData";

export default function HelpContent({ pageData }: { pageData: HelpPage }) {
	return (
		<div className=" animate-in fade-in slide-in-from-bottom-4 duration-500">
			<header className="space-y-4">
				<h1 className="!text-[28px] font-bold tracking-tight text-gray-900 leading-tight">{pageData.title}</h1>
				<p className="text-base text-gray-600 leading-relaxed max-w-3xl">{pageData.content}</p>
			</header>

			{pageData.sections && (
				<div className="pt-8 space-y-12 border-t border-gray-100 mt-8">
					{pageData.sections.map((section) => (
						<article key={section.title} className="space-y-6">
							<h2 className="text-2xl font-semibold text-gray-900">{section.title}</h2>
							<div className="space-y-1">
								{section.items.map((item, idx) => (
									<div key={idx} className="flex gap-4 items-start">
										<span className="flex-none flex items-center justify-center w-8 h-8 rounded-full bg-gray-50 text-gray-900 font-bold text-sm border border-gray-100">
											{idx + 1}.
										</span>
										<p className="text-base text-gray-600 pt-0.5 leading-relaxed">{item}</p>
									</div>
								))}
							</div>
						</article>
					))}
				</div>
			)}
		</div>
	);
}
