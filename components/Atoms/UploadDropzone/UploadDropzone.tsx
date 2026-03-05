"use client";

import { cn } from "@/lib/utils";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Upload } from "lucide-react";
import { useCallback, useId, useMemo, useRef, useState } from "react";

type UploadDropzoneProps = {
	label: string;
	helperText?: string;
	disabled?: boolean;
	multiple?: boolean;
	accept?: string;
	className?: string;
	onFilesSelected: (files: File[]) => void;
};

export default function UploadDropzone({
	label,
	helperText = "Drag and drop your files here or upload files.",
	disabled = false,
	multiple = true,
	accept,
	className,
	onFilesSelected,
}: UploadDropzoneProps) {
	const id = useId();
	const inputRef = useRef<HTMLInputElement>(null);
	const [isDragging, setIsDragging] = useState(false);

	const browseTextParts = useMemo(() => {
		const token = "upload files";
		const idx = helperText.toLowerCase().indexOf(token);
		if (idx === -1) return { before: helperText, link: token, after: "" };
		return {
			before: helperText.slice(0, idx),
			link: helperText.slice(idx, idx + token.length),
			after: helperText.slice(idx + token.length),
		};
	}, [helperText]);

	const emitFiles = useCallback(
		(fileList: FileList | null) => {
			if (!fileList) return;
			const files = Array.from(fileList);
			if (files.length === 0) return;
			onFilesSelected(files);
		},
		[onFilesSelected],
	);

	const openPicker = useCallback(() => {
		if (disabled) return;
		inputRef.current?.click();
	}, [disabled]);

	const onDragOver = useCallback(
		(e: React.DragEvent) => {
			if (disabled) return;
			e.preventDefault();
			e.stopPropagation();
			setIsDragging(true);
		},
		[disabled],
	);

	const onDragLeave = useCallback((e: React.DragEvent) => {
		e.preventDefault();
		e.stopPropagation();
		setIsDragging(false);
	}, []);

	const onDrop = useCallback(
		(e: React.DragEvent) => {
			if (disabled) return;
			e.preventDefault();
			e.stopPropagation();
			setIsDragging(false);
			emitFiles(e.dataTransfer.files);
		},
		[disabled, emitFiles],
	);

	return (
		<div className={cn("w-full", className)}>
			<Input
				ref={inputRef}
				id={id}
				type="file"
				multiple={multiple}
				accept={accept}
				disabled={disabled}
				className="hidden"
				onChange={(e) => {
					emitFiles(e.target.files);
					if (e.target) e.target.value = "";
				}}
			/>

			<div
				role="button"
				tabIndex={disabled ? -1 : 0}
				aria-disabled={disabled}
				onClick={openPicker}
				onKeyDown={(e) => {
					if (disabled) return;
					if (e.key === "Enter" || e.key === " ") openPicker();
				}}
				onDragOver={onDragOver}
				onDragLeave={onDragLeave}
				onDrop={onDrop}
				className={cn(
					"w-full rounded-lg border-2 border-dashed border-orange-variant bg-black px-6 py-5 shadow-[-0.82px_6.53px_15.51px_0px_#0000000D,-3.26px_27.75px_27.75px_0px_#0000000A,-8.16px_62.03px_37.55px_0px_#00000008,-14.69px_110.19px_44.89px_0px_#00000003,-22.85px_172.22px_48.97px_0px_#00000000] transition-colors",
					"flex flex-col items-center justify-center text-center",
					"hover:border-orange-dark-variant hover:bg-orange-variant/10",
					"focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2",
					disabled && "opacity-50 cursor-not-allowed",
					isDragging && "border-primary bg-primary/5",
					!disabled && !isDragging && "cursor-pointer",
				)}
			>
				<div className="flex justify-between gap-10 max-w-[400px]">
					<div className="mb-2 flex items-center justify-center">
						<div className="rounded-md">
							<Upload className="h-11 w-11 text-orange-variant" strokeWidth={1.1} />
						</div>
					</div>

					<div className="right-col text-left">
						<div className="text-lg font-semibold leading-6">
							<span className=" text-white text-[18px] font-medium">{label}</span>
						</div>

						<div className="mt-1 text-[14px] text-muted-foreground">
							{browseTextParts.before}
							<Button
								variant="link"
								size="sm"
								onClick={(e) => {
									e.stopPropagation();
									openPicker();
								}}
								disabled={disabled}
								className="h-auto p-0 text-[14px] text-orange-variant hover:text-orange-dark-variant font-medium"
							>
								{browseTextParts.link}
							</Button>
							{browseTextParts.after}
						</div>
					</div>
				</div>
			</div>
		</div>
	);
}
