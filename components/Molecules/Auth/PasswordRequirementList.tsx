"use client";

import { cn } from "@/lib/utils";
import { getPasswordRequirementStates } from "@/validations/password.validation";
import { CheckCircle2, Circle } from "lucide-react";

interface PasswordRequirementListProps {
	password: string;
	className?: string;
}

export default function PasswordRequirementList({ password, className }: PasswordRequirementListProps) {
	const requirementStates = getPasswordRequirementStates(password);

	return (
		<div className={cn("space-y-1.5", className)}>
			{requirementStates.map((requirement) => (
				<div
					key={requirement.key}
					className={cn(
						"flex items-center gap-2 text-[11px] leading-5",
						requirement.met ? "text-emerald-300" : "text-white/38",
					)}
				>
					{requirement.met ? (
						<CheckCircle2 className="h-3.5 w-3.5 shrink-0" />
					) : (
						<Circle className="h-3.5 w-3.5 shrink-0" />
					)}
					<span>{requirement.label}</span>
				</div>
			))}
		</div>
	);
}
