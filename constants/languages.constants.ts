export const SUPPORTED_CHAT_LANGUAGES = [
	{ code: "en", label: "English" },
	{ code: "es", label: "Spanish" },
	{ code: "fr", label: "French" },
	{ code: "de", label: "German" },
	{ code: "hi", label: "Hindi" },
	{ code: "ar", label: "Arabic" },
	{ code: "pt", label: "Portuguese" },
	{ code: "ru", label: "Russian" },
	{ code: "ja", label: "Japanese" },
	{ code: "zh", label: "Chinese" },
	{ code: "it", label: "Italian" },
	{ code: "nl", label: "Dutch" },
	{ code: "ko", label: "Korean" },
	{ code: "tr", label: "Turkish" },
	{ code: "pl", label: "Polish" },
] as const;

export const SUPPORTED_CHAT_LANGUAGE_CODES = SUPPORTED_CHAT_LANGUAGES.map((language) => language.code);
