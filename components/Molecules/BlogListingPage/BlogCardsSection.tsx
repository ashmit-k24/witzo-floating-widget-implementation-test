"use client";

import BlogCard from "@/components/Atoms/BlogCard";
import { Pagination } from "@/components/ui/pagination";
import { Skeleton } from "@/components/ui/skeleton";
import { useSearchParams, useRouter } from "next/navigation";
import React, { useMemo, useRef, useTransition } from "react";

interface BlogCardData {
	title: string;
	slug: string;
	featuredImage: string;
	meta?: {
		description?: string;
	};
	date: string;
	timeToRead: string;
}

interface BlogCardsSectionProps {
	data: BlogCardData[];
}

const ITEMS_PER_PAGE = 6;

const BlogCardsSection: React.FC<BlogCardsSectionProps> = ({ data }) => {
	const searchParams = useSearchParams();
	const router = useRouter();
	const sectionRef = useRef<HTMLElement>(null);
	const [isPending, startTransition] = useTransition();

	const currentPage = useMemo(() => {
		const page = parseInt(searchParams.get("page") || "1", 10);
		return isNaN(page) || page < 1 ? 1 : page;
	}, [searchParams]);

	const totalPages = Math.ceil(data.length / ITEMS_PER_PAGE);

	const paginatedData = useMemo(() => {
		const start = (currentPage - 1) * ITEMS_PER_PAGE;
		return data.slice(start, start + ITEMS_PER_PAGE);
	}, [data, currentPage]);

	const handlePageChange = (page: number) => {
		const params = new URLSearchParams(searchParams.toString());
		params.set("page", page.toString());

		startTransition(() => {
			router.replace(`?${params.toString()}`, { scroll: false });
			sectionRef.current?.scrollIntoView({ behavior: "smooth", block: "start" });
		});
	};

	return (
		<section ref={sectionRef} className="BlogCardsSection sec-padding" data-nav-theme="dark-text">
			<div className="container">
				<div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-x-6 gap-y-14 mb-12">
					{isPending
						? Array.from({ length: ITEMS_PER_PAGE }).map((_, index) => (
								<div key={index} className="flex flex-col gap-4 min-h-[320px]">
									<Skeleton className="w-full h-[300px] md:h-[384px] rounded-lg" />
									<Skeleton className="h-8 mt-4 w-3/4" />
									<Skeleton className="h-4 w-full" />
									<Skeleton className="h-4 w-5/6" />
									<Skeleton className="h-4 w-3/6" />
								</div>
							))
						: paginatedData.map((post: BlogCardData, index: number) => (
								<div key={post.slug || index}>
									<BlogCard
										title={post.title}
										slug={post.slug}
										featuredImage={post.featuredImage}
										description={post.meta?.description}
										date={post.date}
										timeToRead={post.timeToRead}
									/>
								</div>
							))}
				</div>

				{totalPages > 1 && (
					<div className="flex justify-center">
						<Pagination currentPage={currentPage} totalPages={totalPages} onPageChange={handlePageChange} />
					</div>
				)}
			</div>
		</section>
	);
};

export default BlogCardsSection;
