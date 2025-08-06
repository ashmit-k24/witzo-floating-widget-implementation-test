import BlogListing from "@/components/Organisms/BlogListing/BlogListing";
import React, { Suspense } from "react";

const page = () => {
	return (
		<>
			<Suspense fallback={<div className="h-screen flex items-center justify-center">Loading...</div>}>
				<BlogListing />
			</Suspense>
		</>
	);
};

export default page;
