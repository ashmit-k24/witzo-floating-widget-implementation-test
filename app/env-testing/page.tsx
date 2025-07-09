const page = () => {
	return (
		<div className="mt-40 mb-20 ml-20">
			<div>APP_ENV: {process.env.APP_ENV}</div>
			<div>BASE_URL: {process.env.BASE_URL}</div>
			<div>MAIL_MAILER: {process.env.MAIL_MAILER}</div>
			<div>MAIL_HOST: {process.env.MAIL_HOST}</div>
			<div>MAIL_PORT: {process.env.MAIL_PORT}</div>
			<div>MAIL_USERNAME: {process.env.MAIL_USERNAME}</div>
			<div>MAIL_PASSWORD: {process.env.MAIL_PASSWORD}</div>
			<div>MAIL_ENCRYPTION: {process.env.MAIL_ENCRYPTION}</div>
			<div>MAIL_FROM_ADDRESS: {process.env.MAIL_FROM_ADDRESS}</div>
			<div>MAIL_FROM_NAME: {process.env.MAIL_FROM_NAME}</div>
			<div>NEXT_PUBLIC_TESTING_ENV: {process.env.NEXT_PUBLIC_TESTING_ENV}</div>
		</div>
	);
};

export default page;
