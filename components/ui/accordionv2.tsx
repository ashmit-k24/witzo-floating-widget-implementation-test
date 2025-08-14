"use client";

import * as React from "react";
import * as AccordionPrimitive from "@radix-ui/react-accordion";
import { cn } from "@/lib/utils";

function AccordionV2({ ...props }: React.ComponentProps<typeof AccordionPrimitive.Root>) {
	return <AccordionPrimitive.Root data-slot="accordion" {...props} />;
}

function AccordionItemV2({ className, ...props }: React.ComponentProps<typeof AccordionPrimitive.Item>) {
	return (
		<AccordionPrimitive.Item
			data-slot="accordion-item"
			className={cn(
				"border-b last:border-b-0 p-4 md:p-6  data-[state=open]:bg-gray-100 data-[state=open]:rounded-2xl",
				className,
			)}
			{...props}
		/>
	);
}

function AccordionTriggerV2({
	className,
	children,
	...props
}: React.ComponentProps<typeof AccordionPrimitive.Trigger>) {
	return (
		<AccordionPrimitive.Header className="flex w-full">
			<AccordionPrimitive.Trigger
				data-slot="accordion-trigger"
				className={cn(
					"group flex flex-1 cursor-pointer items-start justify-between gap-4 rounded-md text-left text-base lg:text-xl font-normal transition-all outline-none focus-visible:ring-[3px] focus-visible:ring-ring/50 focus-visible:border-ring disabled:pointer-events-none disabled:opacity-50 data-[state=open]:font-medium",
					className,
				)}
				{...props}
			>
				{children}
				<span className="text-3xl font-bold transition-transform duration-200">
					<span className="group-data-[state=open]:hidden">+</span>
					<span className="hidden group-data-[state=open]:inline">−</span>
				</span>
			</AccordionPrimitive.Trigger>
		</AccordionPrimitive.Header>
	);
}

function AccordionContentV2({
	className,
	children,
	...props
}: React.ComponentProps<typeof AccordionPrimitive.Content>) {
	return (
		<AccordionPrimitive.Content
			data-slot="accordion-content"
			className={cn(
				"overflow-hidden text-base text-content-body-text transition-all data-[state=closed]:animate-accordion-up pt-4 data-[state=open]:animate-accordion-down",
				className,
			)}
			{...props}
		>
			<div className={cn("pt-0 pb-4", className)}>{children}</div>
		</AccordionPrimitive.Content>
	);
}

export { AccordionV2, AccordionItemV2, AccordionTriggerV2, AccordionContentV2 };
