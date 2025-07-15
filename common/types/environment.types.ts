declare global {
	namespace NodeJS {
		interface ProcessEnv {
			WITZO_APPLICATION_ENV: string;
			MAIL_MAILER: string;
			MAIL_HOST: string;
			MAIL_PORT: string;
			MAIL_USERNAME: string;
			MAIL_PASSWORD: string;
			MAIL_ENCRYPTION: string;
			MAIL_FROM_ADDRESS: string;
			MAIL_FROM_NAME: string;
			BASE_URL: string;
      NODE_ENVIRONMENT: string;
		}
	}
}

export {};
