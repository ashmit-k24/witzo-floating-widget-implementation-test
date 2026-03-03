import { IMAGE_URLS } from "@/constants/images.constants";
import Image from "next/image";
import React from "react";

export default function page() {
	return (
		<div>
			<h1>
				Getting Started for WITZO: <br /> From Website URL to Live AI Agent
			</h1>
			<p>
				Most business owners don’t need another software dashboard. They need faster responses, better lead filtering,
				and a practical way to turn website traffic into conversations. Getting started for WITZO is designed around
				that reality. Instead of building an AI agent from scratch, you sign up, enter your website URL, review what
				gets scraped, customize the chat widget, and embed a small script. That is the core workflow.
			</p>

			<p>
				This approach matters because speed to deployment often determines adoption. According to HubSpot, 90 percent of
				customers expect an immediate response when they have a support question. At the same time, Harvard Business
				Review reports that companies responding to leads within five minutes are 21 times more likely to qualify them.
				Static websites cannot meet those expectations. A properly deployed AI agent can.
			</p>
			<p>
				What follows is a practical walkthrough of how WITZO moves from registration to live deployment, and what you
				should pay attention to along the way.
			</p>

			<hr className="my-10" />

			<div className="flex py-10 gap-10">
				<div className="w-1/2">
					<h2>How WITZO Converts Your Website into an AI Agent</h2>
					<p>
						WITZO turns your existing website content into a conversational AI agent by scraping, structuring, and
						indexing your pages for retrieval based responses.
					</p>

					<p>
						Instead of manually feeding FAQs or building decision trees, you provide your website URL. The platform
						scans publicly accessible pages, extracts readable content, and prepares it for training. You then see a
						list of the pages discovered, giving you visibility before proceeding.
					</p>

					<p>
						That visibility is not cosmetic. Many chatbot tools train blindly on whatever they can access. In practice,
						that reduces answer quality. By showing scraped URLs before training, WITZO allows you to exclude irrelevant
						pages such as outdated blog posts, legal pages, or temporary landing pages.
					</p>
				</div>
				<div className="w-1/2">
					<Image src={IMAGE_URLS.HERO_SECTION} height={500} width={500} alt="" />
				</div>
			</div>

			<hr className="my-10" />
		</div>
	);
}
