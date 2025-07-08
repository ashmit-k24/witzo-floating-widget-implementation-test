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
				"We begin by understanding your business needs, objectives, and specific requirements for the AI agent. This phase involves stakeholder interviews, workflow analysis, and defining success metrics.",
			image: IMAGE_URLS.DISCOVERY_REQUIREMENTS,
		},
		{
			id: 2,
			step: "02.",
			title: "Design & Prototyping",
			description:
				"Next, the UX and AI expert team at Witco designs a user-focused interface. This includes optimizing the AI agents so they can improve user interaction and experience.",
			image: IMAGE_URLS.DESIGN_PROTOTYPING,
		},
		{
			id: 3,
			step: "03.",
			title: "Model Development & Training",
			description:
				"Our AI engineers develop and train custom models tailored to your specific use case. We utilize advanced machine learning techniques and fine-tune models for optimal performance.",
			image: IMAGE_URLS.MODEL_DEVELOPMENT_TRAINING,
		},
		{
			id: 4,
			step: "04.",
			title: "Integration & Testing",
			description:
				"We integrate the AI agent into your existing systems and conduct comprehensive testing. This includes performance testing, security audits, and user acceptance testing.",
			image: IMAGE_URLS.INTEGRATION_TESTING,
		},
		{
			id: 5,
			step: "05.",
			title: "Deployment & Launch",
			description:
				"After thorough testing, we deploy the AI agent to your production environment. We ensure smooth rollout with minimal disruption to your operations.",
			image: IMAGE_URLS.DEPLOYMENT_LAUNCH,
		},
		{
			id: 6,
			step: "06.",
			title: "Ongoing Optimization",
			description:
				"Post-launch, we continuously monitor performance and optimize the AI agent based on real-world usage data and feedback to ensure sustained improvement.",
			image: IMAGE_URLS.ONGOING_OPTIMIZATION,
		},
	],
};
