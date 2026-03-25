"use client";

import * as React from "react";
import { cn } from "@/lib/utils";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";

export interface FloatingLabelInputProps extends React.InputHTMLAttributes<HTMLInputElement> {
	label: string;
}

const FloatingLabelInput = React.forwardRef<HTMLInputElement, FloatingLabelInputProps>(
	({ className, label, id, ...props }, ref) => {
		// Generate a stable id, but allow an explicit id to override it without conditional hook calls
		const generatedId = React.useId();
		const inputId = id ?? generatedId;

		return (
			<div className="group relative w-full">
				<Input
					{...props}
					id={inputId}
					ref={ref}
					placeholder=" "
					className={cn(
						"peer h-[50px] w-full rounded-[8px] border-[#E2E4E9] bg-white px-4 pt-4 text-sm text-gray-900 shadow-none transition-all placeholder:text-transparent focus-visible:ring-1 focus-visible:ring-[#3ad07f] disabled:cursor-not-allowed disabled:opacity-50",
						className,
					)}
				/>
				<Label
					htmlFor={inputId}
					className={cn(
						"pointer-events-none absolute left-4 top-1/2 -translate-y-1/2 text-sm text-[#B3B3B3] transition-all origin-left mb-0",
						"peer-placeholder-shown:top-1/2 peer-placeholder-shown:-translate-y-1/2 peer-placeholder-shown:scale-100",
						"peer-focus:top-3 peer-focus:-translate-y-1/2 peer-focus:scale-85",
						"peer-[:not(:placeholder-shown)]:top-3 peer-[:not(:placeholder-shown)]:-translate-y-1/2 peer-[:not(:placeholder-shown)]:scale-85",
						"group-hover:text-[#3ad07f] peer-focus:text-[#3ad07f]",
					)}
				>
					<span>{label}</span>
				</Label>
			</div>
		);
	},
);
FloatingLabelInput.displayName = "FloatingLabelInput";

export { FloatingLabelInput };
