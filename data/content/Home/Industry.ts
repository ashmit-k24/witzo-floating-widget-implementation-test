import { IMAGE_URLS } from "@/constants/images.constants";

export const IndustryProps = {
	SmallHeading: "Industries",
	Heading: "Industry Solutions & Applications",
	card: [
		{
			title: "Healthcare",
			image: IMAGE_URLS.HEALTHCARE,
			alt: "AI Voice Agents for Healthcare",
			description:
				"Our conversational AI development for healthcare institutions is HIPAA-compliant and handles appointment bookings, prescription reminders, medical FAQs, etc.",
		},
		{
			title: "E-commerce",
			image: IMAGE_URLS.ECOMMERCE,
			alt: "Retail & ecommerce",
			description:
				"E-commerce businesses can provide multilingual support, 24/7 customer support, and automatically handle returns or complaints with our AI agents.",
		},
		{
			title: "Education",
			image: IMAGE_URLS.EDUCATION,
			alt: "Ai voice agent for edtech",
			description:
				"We use advanced tech and train AI agents with specific academic knowledge to improve student learning and faculty teaching experience.",
		},
		{
			title: "Real estate",
			image: IMAGE_URLS.REALESTATE,
			alt: "Ai voice agent for edtech",
			description:
				"From lead follow-ups and handling buyer queries to personalized property suggestions, our AI agents increase lead-to-sale for the real estate industry.",
		},
	],
};
