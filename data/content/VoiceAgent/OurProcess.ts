import { IMAGE_URLS } from "@/constants/images.constants";

export const OurProcessContent = {
	small_heading: "Our Process",
	heading: "Our AI Voice Agent Development Process",
	data: [
		{
			id: 1,
			step: "01.",
			title: "Discovery & Requirement Analysis",
			description:
				"Every project starts with a clear understanding of your objectives, customer needs, and technical setup. This stage helps define clear applications and establishes a strong foundation for a successful voice solution.",
			image: IMAGE_URLS.DISCOVERY_AND_REQUIREMENT_ANALYSIS,
		},
		{
			id: 2,
			step: "02.",
			title: "Voice UI & Conversation Design",
			description:
				"Our experts craft effective voice interactions, designing flows that feel natural and user-friendly. This includes defining intents, responses, tone, and fallback strategies to experience seamless conversation.",
			image: IMAGE_URLS.VOICE_UI_AND_CONVERSATION_DESIGN_1,
		},
		{
			id: 3,
			step: "03.",
			title: "AI Model Development & Training",
			description:
				"Custom AI models are developed and refined using targeted data that reflects your industry environment and use cases. This enables accurate intent recognition, natural responses, and smarter automation tailored to your unique needs.",
			image: IMAGE_URLS.AL_MODEL_DEVELOPMENT_AND_TRAINING,
		},
		{
			id: 4,
			step: "04.",
			title: "Testing, QA & Tuning",
			description:
				"We thoroughly test the voice agent for accuracy, responsiveness, and stability. Tuning is performed to refine behavior, tone, and performance before live deployment to confirm  high-quality interactions.",
			image: IMAGE_URLS.TESTING_QA_AND_TUNING,
		},
		{
			id: 5,
			step: "05.",
			title: "Deployment & Continuous Optimization",
			description:
				"Your AI Voice Agent for Businesses is deployed across chosen platforms. We continuously monitor performance, update models, and optimize based on analytics to improve results and user satisfaction over time.",
			image: IMAGE_URLS.DEPLOYMENT_AND_CONTINUOUS_OPTIMIZATION,
		},
	],
};
