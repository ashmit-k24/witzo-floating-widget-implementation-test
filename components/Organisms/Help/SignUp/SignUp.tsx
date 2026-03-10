import React from "react";

const Step = ({ number, children }: { number: number; children: React.ReactNode }) => {
	return (
		<div className="flex gap-4">
			<div className="text-gray-400 font-medium w-6">{number}.</div>
			<p className="text-gray-600 leading-relaxed">{children}</p>
		</div>
	);
};

const Section = ({
	title,
	description,
	children,
	id,
}: {
	title: string;
	description?: string;
	children: React.ReactNode;
	id?: string;
}) => {
	return (
		<section className="py-10 border-b border-gray-200" id={id}>
			<h2 className="text-2xl font-semibold text-gray-900">{title}</h2>

			{description && <p className="text-gray-500 mt-2 max-w-[640px]">{description}</p>}

			<div className="mt-6">{children}</div>
		</section>
	);
};

const SignUp = () => {
	return (
		<div id="sign-up" className="max-w-[1100px] mx-auto pb-32">
			{/* Page Header */}
			<div className=" border-b border-gray-200 pb-6">
				<h1 className="section-title-h1 text-[#0f172a]">Create and Access Your Account</h1>

				<p className="text-gray-500 mt-4 max-w-[650px] text-lg">
					Sign up, log in, and understand your dashboard layout to start using Witzo.
				</p>
			</div>

			{/* Email OTP Signup */}
			<Section
				title="Email OTP Signup"
				description="Create your account quickly using a one-time password sent to your email."
			>
				<Step number={1}>Go to the login page.</Step>
				<Step number={2}>Enter your email address.</Step>
				<Step number={3}>
					Click <span className="font-medium text-gray-900">Request OTP</span>.
				</Step>
				<Step number={4}>Enter the OTP sent to your email.</Step>
				<Step number={5}>You are redirected to your dashboard.</Step>
			</Section>

			{/* Google Login */}
			<Section title="Google Login" id="google-login" description="Sign in instantly using your Google account.">
				<Step number={1}>Click Continue with Google.</Step>
				<Step number={2}>Select your Google account.</Step>
				<Step number={3}>Approve access.</Step>
				<Step number={4}>You are redirected to your dashboard.</Step>
			</Section>

			{/* First Time Setup Wizard */}
			<Section
				title="First-Time Setup Wizard"
				description="After your first login, Witzo guides you through a short setup process."
			>
				<Step number={1}>Add Data Sources.</Step>
				<Step number={2}>Configure Widget Customization.</Step>
				<Step number={3}>Embed the script on your website.</Step>

				<p className="text-gray-600 mt-6">Once completed, you gain access to the full dashboard.</p>

				{/* Screenshot */}
				<div className="mt-6 border border-gray-200 rounded-lg overflow-hidden">
					<div className="h-[300px] bg-gray-50 flex items-center justify-center text-gray-400 text-sm">
						Screenshot: Witzo first-time setup wizard
					</div>
				</div>
			</Section>
		</div>
	);
};

export default SignUp;
