interface OmnichannelAIProps {
	data: OmnichannelCard[];
}

interface OmnichannelCard {
	link: string | "";
	image: string | "";
	title: string;
	desc: string;
}
