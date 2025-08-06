"use client";

import * as AccordionPrimitive from "@radix-ui/react-accordion";
import * as React from "react";
import { cn } from "@/lib/utils";

const Accordion = AccordionPrimitive.Root;

const AccordionItem = React.forwardRef<
	React.ElementRef<typeof AccordionPrimitive.Item>,
	React.ComponentPropsWithoutRef<typeof AccordionPrimitive.Item>
>(({ className, ...props }, ref) => (
	<AccordionPrimitive.Item
		ref={ref}
		className={cn(
			"bg-[#efeeef] md:py-6 py-5 md:px-10 px-5 rounded-2xl md:rounded-3xl transition-shadow shadow-sm hover:shadow-md duration-300",
			"mt-4 text-left",
			className,
		)}
		{...props}
	/>
));
AccordionItem.displayName = "AccordionItem";

const AccordionTrigger = React.forwardRef<
	React.ElementRef<typeof AccordionPrimitive.Trigger>,
	React.ComponentPropsWithoutRef<typeof AccordionPrimitive.Trigger>
>(({ className, children, ...props }, ref) => (
	<AccordionPrimitive.Header className="flex w-full items-center !mt-2">
		<AccordionPrimitive.Trigger
			ref={ref}
			className={cn(
				"group flex w-full items-center !mt-0 justify-between text-left font-medium text-[18px] md:text-[20px] tracking-tight cursor-pointer text-midnightBlue focus:outline-none focus-visible:ring-2 focus-visible:ring-ring transition-all duration-300",
				className,
			)}
			{...props}
		>
			<span className="max-w-[85%]">{children}</span>
			<div className="h-[42px] w-[42px] shrink-0 bg-white rounded-full shadow-sm flex items-center justify-center transition-transform duration-300 group-data-[state=open]:rotate-180">
				<svg width="16" height="10" viewBox="0 0 16 10" fill="none" xmlns="http://www.w3.org/2000/svg">
					<path d="M2 2L8 8L14 2" stroke="#01091a" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" />
				</svg>
			</div>
		</AccordionPrimitive.Trigger>
	</AccordionPrimitive.Header>
));
AccordionTrigger.displayName = "AccordionTrigger";

const AccordionContent = React.forwardRef<
	React.ElementRef<typeof AccordionPrimitive.Content>,
	React.ComponentPropsWithoutRef<typeof AccordionPrimitive.Content>
>(({ className, children, ...props }, ref) => (
	<AccordionPrimitive.Content
		ref={ref}
		className={cn(
			"overflow-hidden text-base leading-relaxed text-muted-foreground transition-all duration-300 data-[state=closed]:animate-accordion-up data-[state=open]:animate-accordion-down",
			className,
		)}
		{...props}
	>
		<div className="pt-4">{children}</div>
	</AccordionPrimitive.Content>
));
AccordionContent.displayName = "AccordionContent";

export { Accordion, AccordionItem, AccordionTrigger, AccordionContent };
