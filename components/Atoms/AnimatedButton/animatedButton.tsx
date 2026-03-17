import React from "react";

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
		"relative isolate inline-flex items-center justify-center",
		"overflow-hidden leading-[150%]",
		"transition-[transform,box-shadow,border-color,background-color] duration-300 ease-out",
		"hover:-translate-y-0.5",
		"disabled:hover:translate-y-0",
		"group",
		"rounded-[16px]",
		"z-10",
		"cursor-pointer",
		"text-decoration-none",
		"font-nunito",
		"border border-white/90",
		"bg-black text-white",
		"shadow-[0_0_0_1px_rgba(255,255,255,0.08),0_18px_48px_rgba(121,8,251,0.18),0_10px_28px_rgba(189,35,161,0.12)]",
		"hover:border-white hover:shadow-[0_0_0_1px_rgba(255,255,255,0.14),0_24px_60px_rgba(121,8,251,0.24),0_12px_32px_rgba(189,35,161,0.16)]",
		"before:pointer-events-none before:absolute before:inset-0 before:rounded-[inherit] before:bg-[linear-gradient(180deg,rgba(255,255,255,0.08),rgba(255,255,255,0.01))] before:content-['']",
		"[&>*]:relative [&>*]:z-10",
	];

	const outlineStyles = [
		"bg-black/88 border-white/75 text-white",
		"shadow-[0_0_0_1px_rgba(255,255,255,0.06),0_14px_40px_rgba(121,8,251,0.12)]",
		"hover:bg-black hover:border-white",
	].join(" ");

	const outlineStyles2 = ["bg-black border-white/90 text-white"].join(" ");

	const filledStyles = ["bg-black text-white"].join(" ");

	const spacingStyles = "min-h-[48px] px-6 py-3";

	const variantClasses: string =
		variant === "outline"
			? outlineStyles
			: variant === "filled"
				? filledStyles
				: variant === "gradient"
					? filledStyles
					: outlineStyles2;
	const finalClassName = [...base, spacingStyles, variantClasses, className].join(" ");

	const content = <span className="inline-flex items-center gap-x-3">{children}</span>;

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
