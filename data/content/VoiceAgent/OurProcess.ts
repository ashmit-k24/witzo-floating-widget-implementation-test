import { IMAGE_URLS } from "@/constants/images.constants";

export const OurProcessContent = {
	small_heading: "Our Process",
	heading: "Our AI Agent Development Process",
	data: [
		{
			id: 1,
			step: "01.",
			title: "Discovery & Requirements",
			description:
				"Our AI agent development process starts with an industry-specific roadmap, where we understand your business needs and areas of improvement, which helps us identify the goals to build AI agents.",
			image: IMAGE_URLS.DISCOVERY_REQUIREMENTS,
		},
		{
			id: 2,
			step: "02.",
			title: "Design & Prototyping",
			description:
				"Next, the UX and AI expert team at Witzo designs a user-focused interface. This includes optimizing the AI agents so they can improve user interaction and experience.",
			image: IMAGE_URLS.DESIGN_PROTOTYPING,
		},
		{
			id: 3,
			step: "03.",
			title: "Model Development & Training",
			description:
				"Our AI agent development company uses advanced technologies like LLMs, Machine Learning, and Natural Language Processing to develop and conduct real-time testing of the agent.",
			image: IMAGE_URLS.MODEL_DEVELOPMENT_TRAINING,
		},
		{
			id: 4,
			step: "04.",
			title: "Integration & Testing",
			description:
				"Our experienced team integrates the AI agent with your existing business tech stack, like databases, third-party applications, etc., using secure APIs, and then runs tests to check their performance.",
			image: IMAGE_URLS.INTEGRATION_TESTING,
		},
		{
			id: 5,
			step: "05.",
			title: "Deployment & Launch",
			description:
				"After testing, our AI agent builder launches the AI agent as per your business needs. We measure its performance by tracking its data in the analytics dashboard continuously.",
			image: IMAGE_URLS.DEPLOYMENT_LAUNCH,
		},
		{
			id: 6,
			step: "06.",
			title: "Ongoing Optimization",
			description:
				"At Witzo, we don’t just develop AI agents and launch them. We offer continuous updates, optimization, and support to make sure the agent’s performance and functionality are smooth.",
			image: IMAGE_URLS.ONGOING_OPTIMIZATION,
		},
	],
};
