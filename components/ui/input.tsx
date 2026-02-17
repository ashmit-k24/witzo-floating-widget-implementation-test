import * as React from "react";

import { cn } from "@/lib/utils";

type InputVariant = "default" | "auth";

function Input({
	className,
	type,
	variant = "default",
	...props
}: React.ComponentProps<"input"> & { variant?: InputVariant }) {
	return (
		<input
			type={type}
			data-slot="input"
			className={cn(
				variant === "auth"
					? "pl-10 border border-[0.5px] border-[#E1E1E1]/50 shadow-[-0.82px_6.53px_15.51px_0px_#0000000D,-3.26px_27.75px_27.75px_0px_#0000000A,-8.16px_62.03px_37.55px_0px_#00000008,-14.69px_110.19px_44.89px_0px_#00000003,-22.85px_172.22px_48.97px_0px_#00000000] h-[58px] rounded-[5px]  w-full"
					: "file:text-foreground placeholder:text-muted-foreground selection:bg-primary selection:text-primary-foreground dark:bg-input/30 border-input flex h-9 w-full min-w-0 rounded-md border bg-transparent px-3 py-1 text-base shadow-xs transition-[color,box-shadow] outline-none file:inline-flex file:h-7 file:border-0 file:bg-transparent file:text-sm file:font-medium disabled:pointer-events-none disabled:cursor-not-allowed disabled:opacity-50 md:text-sm",
				variant === "auth"
					? "focus-visible:outline-none"
					: "focus-visible:border-ring focus-visible:ring-ring/50 focus-visible:ring-[3px]",
				variant === "auth"
					? ""
					: "aria-invalid:ring-destructive/20 dark:aria-invalid:ring-destructive/40 aria-invalid:border-destructive",
				className,
			)}
			{...props}
		/>
	);
}

export { Input };
