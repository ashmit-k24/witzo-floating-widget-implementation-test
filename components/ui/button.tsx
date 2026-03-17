import { Slot } from "@radix-ui/react-slot";
import { cva, type VariantProps } from "class-variance-authority";
import * as React from "react";

import { cn } from "@/lib/utils";

const siteButtonBase =
	"relative isolate overflow-hidden border border-white/90 bg-black text-white shadow-[0_0_0_1px_rgba(255,255,255,0.08),0_18px_48px_rgba(121,8,251,0.18),0_10px_28px_rgba(189,35,161,0.12)] transition-[transform,box-shadow,border-color,background-color] duration-300 ease-out hover:-translate-y-0.5 hover:border-white hover:shadow-[0_0_0_1px_rgba(255,255,255,0.14),0_24px_60px_rgba(121,8,251,0.24),0_12px_32px_rgba(189,35,161,0.16)] disabled:hover:translate-y-0 [&>*]:relative [&>*]:z-10 before:pointer-events-none before:absolute before:inset-0 before:rounded-[inherit] before:bg-[linear-gradient(180deg,rgba(255,255,255,0.08),rgba(255,255,255,0.01))] before:content-['']";

const siteButtonOutline =
	"relative isolate overflow-hidden border border-white/75 bg-black/88 text-white shadow-[0_0_0_1px_rgba(255,255,255,0.06),0_14px_40px_rgba(121,8,251,0.12)] transition-[transform,box-shadow,border-color,background-color] duration-300 ease-out hover:-translate-y-0.5 hover:border-white hover:bg-black hover:shadow-[0_0_0_1px_rgba(255,255,255,0.12),0_22px_56px_rgba(121,8,251,0.2)] disabled:hover:translate-y-0 [&>*]:relative [&>*]:z-10 before:pointer-events-none before:absolute before:inset-0 before:rounded-[inherit] before:bg-[linear-gradient(180deg,rgba(255,255,255,0.05),rgba(255,255,255,0))] before:content-['']";

const buttonVariants = cva(
	"inline-flex cursor-pointer items-center justify-center gap-2 whitespace-nowrap rounded-md text-sm font-medium transition-all disabled:pointer-events-none disabled:opacity-50 [&_svg]:pointer-events-none [&_svg:not([class*='size-'])]:size-4 shrink-0 [&_svg]:shrink-0 outline-none focus-visible:border-ring focus-visible:ring-ring/50 focus-visible:ring-[3px] aria-invalid:ring-destructive/20 dark:aria-invalid:ring-destructive/40 aria-invalid:border-destructive",
	{
		variants: {
			variant: {
				default: siteButtonBase,
				destructive:
					"bg-destructive text-white shadow-xs hover:bg-destructive/90 focus-visible:ring-destructive/20 dark:focus-visible:ring-destructive/40 dark:bg-destructive/60",
				outline: siteButtonOutline,
				secondary: siteButtonBase,
				ghost: "hover:bg-accent hover:text-accent-foreground dark:hover:bg-accent/50",
				link: "text-black text-[16px] font-[900]",
				premium: siteButtonBase,
				step_button: siteButtonOutline,
				next_step_button: siteButtonBase,
			},
			size: {
				default: "h-[46px] rounded-[16px] px-6 py-3 has-[>svg]:px-3.5",
				sm: "h-9 rounded-[12px] gap-1.5 px-3.5 has-[>svg]:px-2.5",
				lg: "h-11 rounded-[16px] px-6 has-[>svg]:px-4",
				icon: "size-9 rounded-[14px]",
				premium: "h-[60px] rounded-[18px] px-[40px] text-[18px] font-medium tracking-tight",
			},
		},
		defaultVariants: {
			variant: "default",
			size: "default",
		},
	},
);

type AnchorProps = Omit<React.AnchorHTMLAttributes<HTMLAnchorElement>, "href"> & {
	href: string;
};

type NativeButtonProps = React.ButtonHTMLAttributes<HTMLButtonElement> & {
	href?: undefined;
};

type SlotProps = React.ComponentPropsWithoutRef<typeof Slot>;
type AnchorPropsWithoutHref = Omit<AnchorProps, "href">;

export type ButtonProps = VariantProps<typeof buttonVariants> & {
	asChild?: boolean;
} & (AnchorProps | NativeButtonProps);

function Button({ className, variant, size, asChild = false, href, ...props }: ButtonProps) {
	const sharedProps = {
		"data-slot": "button",
		className: cn(buttonVariants({ variant, size, className })),
	};

	if (asChild) {
		return <Slot {...sharedProps} {...(props as SlotProps)} />;
	}
	if (href) {
		return <a {...sharedProps} {...(props as AnchorPropsWithoutHref)} href={href} />;
	}
	return <button {...sharedProps} {...(props as NativeButtonProps)} />;
}

export { Button, buttonVariants };
