// components/ui/pagination.tsx
"use client";

import React from "react";

interface PaginationProps {
	currentPage: number;
	totalPages: number;
	onPageChange: (page: number) => void;
}

export const Pagination: React.FC<PaginationProps> = ({ currentPage, totalPages, onPageChange }) => {
	const goToPage = (page: number) => {
		if (page >= 1 && page <= totalPages) {
			onPageChange(page);
		}
	};

	return (
		<div className="flex items-center gap-2">
			<button
				onClick={() => goToPage(currentPage - 1)}
				disabled={currentPage === 1}
				className="px-3 py-1 border rounded disabled:opacity-50"
			>
				Prev
			</button>
			{Array.from({ length: totalPages }, (_, idx) => (
				<button
					key={idx}
					onClick={() => goToPage(idx + 1)}
					className={`px-3 py-1 rounded border ${currentPage === idx + 1 ? "bg-primary text-white" : "hover:bg-muted"}`}
				>
					{idx + 1}
				</button>
			))}
			<button
				onClick={() => goToPage(currentPage + 1)}
				disabled={currentPage === totalPages}
				className="px-3 py-1 border rounded disabled:opacity-50"
			>
				Next
			</button>
		</div>
	);
};
