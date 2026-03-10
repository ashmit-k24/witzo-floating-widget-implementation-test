import * as React from "react";
import { Slot } from "@radix-ui/react-slot";
import { cva, type VariantProps } from "class-variance-authority";

import { cn } from "@/lib/utils";

const buttonVariants = cva(
	"inline-flex cursor-pointer items-center justify-center gap-2 whitespace-nowrap rounded-md text-sm font-medium transition-all disabled:pointer-events-none disabled:opacity-50 [&_svg]:pointer-events-none [&_svg:not([class*='size-'])]:size-4 shrink-0 [&_svg]:shrink-0 outline-none focus-visible:border-ring focus-visible:ring-ring/50 focus-visible:ring-[3px] aria-invalid:ring-destructive/20 dark:aria-invalid:ring-destructive/40 aria-invalid:border-destructive",
	{
		variants: {
			variant: {
				default: "bg-primary text-primary-foreground shadow-xs hover:bg-primary/90",
				destructive:
					"bg-destructive text-white shadow-xs hover:bg-destructive/90 focus-visible:ring-destructive/20 dark:focus-visible:ring-destructive/40 dark:bg-destructive/60",

				outline: "border bg-transparent border-white text-white hover:bg-white/5",
				secondary: "bg-secondary text-secondary-foreground shadow-xs hover:bg-secondary/80",
				ghost: "hover:bg-accent hover:text-accent-foreground dark:hover:bg-accent/50",
				link: "text-black text-[16px] font-[900]",
				premium: "btn-premium",
				step_button: "h-12 border border-gray-medium hover:bg-black rounded-[4px] text-white bg-white/5",
				next_step_button:
					"relative isolate overflow-hidden text-white h-20 rounded-none [&>*]:relative [&>*]:z-10 before:absolute before:inset-0 before:z-0 before:pointer-events-none before:bg-[linear-gradient(242.44deg,rgba(107,12,222,0.2)_7.02%,rgba(247,73,69,0.3)_87.34%),linear-gradient(0deg,rgba(0,0,0,0.6),rgba(0,0,0,0.73))] before:transition-opacity before:duration-300 after:absolute after:inset-0 after:z-0 after:pointer-events-none after:bg-[linear-gradient(242.44deg,rgba(107,12,222,0.2)_7.02%,rgba(247,73,69,0.33)_87.34%),linear-gradient(0deg,rgba(0,0,0,0.6),rgba(0,0,0,0.73))] after:opacity-0 after:transition-opacity after:duration-300 hover:after:opacity-100",
			},
			size: {
				default: "h-[45px] px-[32px] py-[18px] has-[>svg]:px-3",
				sm: "h-8 rounded-md gap-1.5 px-3 has-[>svg]:px-2.5",
				lg: "h-10 rounded-md px-6 has-[>svg]:px-4",
				icon: "size-9",
				premium: "h-[56px] px-[48px] text-[20px] font-semibold tracking-tight",
			},
		},
		defaultVariants: {
			variant: "default",
			size: "default",
		},
	},
);

export interface ButtonProps
	extends React.ButtonHTMLAttributes<HTMLButtonElement>,
		VariantProps<typeof buttonVariants> {
	asChild?: boolean;
}

function Button({
	className,
	variant,
	size,
	asChild = false,
	href,
	...props
}: ButtonProps & React.AnchorHTMLAttributes<HTMLAnchorElement>) {
	const Comp = asChild ? Slot : href ? "a" : "button";

	if (variant === "premium") {
		return (
			<div className="btn-premium-container">
				<Comp
					href={href}
					data-slot="button"
					className={cn(buttonVariants({ variant, size, className }))}
					{...(props as any)}
				/>
				<div className="btn-premium-lip" />
			</div>
		);
	}

	return (
		<Comp
			href={href}
			data-slot="button"
			className={cn(buttonVariants({ variant, size, className }))}
			{...(props as any)}
		/>
	);
}

export { Button, buttonVariants };
