import { blogPosts } from "@/data/content/Blogs/BlogsJson";
import { convertNameToSlug } from "@/utils/nameToSlug";

export function UseBlogDetail(slug: string): (typeof blogPosts)[0] | null {
	const blog = blogPosts.find((post) => post.slug === slug);

	return blog || null;
}
