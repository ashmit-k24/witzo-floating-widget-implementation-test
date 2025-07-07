import React from "react";
import Image from "next/image";

// Base props that are common to both button and anchor elements
interface BaseAnimatedButtonProps {
	/** Button label or any React node */
	children: React.ReactNode;
	/** Button style variant */
	variant?: "gradient" | "outline" | "outline2" | "filled";
	/** Additional classes to extend or override styles */
	className?: string;
}

// Props when used as a link (with href)
interface LinkProps extends BaseAnimatedButtonProps {
	/** Destination URL - when provided, renders as an anchor tag */
	href: string;
	/** Link target */
	target?: string;
	/** Link rel attribute */
	rel?: string;
	/** Download attribute for file downloads */
	download?: string;
}

// Props when used as a button (without href)
interface ButtonProps extends BaseAnimatedButtonProps {
	/** Button type */
	type?: "button" | "submit" | "reset";
	/** Disabled state */
	disabled?: boolean;
	/** Click handler */
	onClick?: (event: React.MouseEvent<HTMLButtonElement>) => void;
	/** Form attribute */
	form?: string;
	/** Button name */
	name?: string;
	/** Button value */
	value?: string;
	/** Auto focus */
	autoFocus?: boolean;
	/** ARIA label */
	"aria-label"?: string;
	/** ARIA described by */
	"aria-describedby"?: string;
	/** Tab index */
	tabIndex?: number;
}

// Union type for component props
type AnimatedButtonProps = LinkProps | ButtonProps;

// Type guard to check if props include href (making it a link)
const isLinkProps = (props: AnimatedButtonProps): props is LinkProps => {
	return "href" in props;
};

const AnimatedButton: React.FC<AnimatedButtonProps> = (props) => {
	const { children, variant = "gradient", className = "", ...restProps } = props;

	const base = [
		"relative inline-flex items-center",
		"px-[25px] pt-[11px] pb-[12px]",
		"overflow-hidden leading-[150%]",
		"transition-colors duration-[400ms] ease-[cubic-bezier(0.4,0,0.2,1)]",
		"group",
		"rounded-full",
		"z-10",
		"cursor-pointer",
		"text-decoration-none",
		"font-inherit",
	];

	const gradientStyles = [
		"text-current hover:text-white",
		"z-10",
		"before:content-[''] before:absolute before:left-0 before:top-1/2 before:-translate-y-1/2",
		"before:h-[43px] before:w-[43px] before:rounded-full before:z-[1]",
		"before:bg-[linear-gradient(0deg,#f9dac3_-5.59%,#fe4d3a_28.89%,#bd23a1_62.71%,#7908fb_100.44%,#471791_129.71%)]",
		"before:transition-[width,background] before:duration-[400ms] before:ease-[cubic-bezier(0.4,0,0.2,1)]",
		"hover:before:w-full",
		"hover:before:bg-[linear-gradient(274.1deg,#f9dac3_-0.23%,#fe4d3a_25.31%,#bd23a1_50.37%,#7908fb_78.32%,#471791_100%)]",
	].join(" ");

	const outlineStyles = [
		"border-1 border-white text-white bg-transparent py-[23px] !px-8 rounded-full",
		"hover:bg-white hover:text-black",
	].join(" ");

	const outlineStyles2 = [
		"border-1 border-midnightBlue text-midnightBlue text-sm bg-transparent py-[23px] !px-8 rounded-full",
		"hover:bg-midnightBlue hover:text-white",
	].join(" ");

	const filledStyles = [
		"text-white text-sm",
		"py-[24px] h-[48px] px-4 xl:px-8",
		"rounded-full",
		"bg-[linear-gradient(270.6deg,_#f9dac3_0.12%,_#fe4d3a_15.57%,_#bd23a1_30.54%,_#7908fb_58.39%)]",
	].join(" ");

	const variantClasses: string =
		variant === "outline"
			? outlineStyles
			: variant === "filled"
				? filledStyles
				: variant === "gradient"
					? gradientStyles
					: outlineStyles2;
	const finalClassName = [...base, variantClasses, className].join(" ");

	const content = (
		<span className="inline-flex items-center gap-x-3 z-10">
			{children}
			{variant === "gradient" && (
				<Image
					src="/assets/arrow-right.svg"
					height={16}
					width={16}
					alt=""
					className="mt-1 transition-all duration-[400ms] ease-[cubic-bezier(0.4,0,0.2,1)] transform group-hover:rotate-[60deg] group-hover:brightness-0 group-hover:invert"
				/>
			)}
			{variant === "filled" && (
				<Image
					src="/assets/arrow-right.svg"
					height={16}
					width={16}
					alt=""
					className="mt-1 transition-all duration-[400ms] ease-[cubic-bezier(0.4,0,0.2,1)] transform group-hover:rotate-[60deg] invert"
				/>
			)}
		</span>
	);

	// Render as anchor tag if href is provided
	if (isLinkProps(props)) {
		const { href, target, rel, download, ...linkProps } = restProps as Omit<LinkProps, keyof BaseAnimatedButtonProps>;
		return (
			<a href={href} target={target} rel={rel} download={download} className={finalClassName} {...linkProps}>
				{content}
			</a>
		);
	}

	// Render as button tag if href is not provided
	const buttonProps = restProps as Omit<ButtonProps, keyof BaseAnimatedButtonProps>;
	return (
		<button className={finalClassName} {...buttonProps}>
			{content}
		</button>
	);
};

export default AnimatedButton;
