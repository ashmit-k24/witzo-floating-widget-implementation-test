interface BlogPostMeta {
	title: string;
	description: string;
	slug: string;
	image?: string;
}

interface BlogPost {
	title: string;
	slug: string;
	featuredImage: string;
	date: string;
	timeToRead: string;
	meta: BlogPostMeta;
	content: any;
}
