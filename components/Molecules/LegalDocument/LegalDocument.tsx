import type { ReactNode } from "react";

interface LegalDocumentProps {
	title: string;
	lastUpdated?: string;
	children: ReactNode;
}

export default function LegalDocument({ title, lastUpdated, children }: LegalDocumentProps) {
	return (
		<div className="sec-padding bg-midnightBlue">
			<div className="container text-white/80">
				<div className="mx-auto px-3 pt-20 md:w-9/12 md:pt-0">
					<h1 className="mb-4 text-4xl font-bold text-white">{title}</h1>
					{lastUpdated ? <p className="mb-8 text-sm text-gray-500">Last Updated: {lastUpdated}</p> : null}
					<div className="space-y-4">{children}</div>
				</div>
			</div>
		</div>
	);
}
