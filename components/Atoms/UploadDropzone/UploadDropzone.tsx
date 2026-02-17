"use client";

import { cn } from "@/lib/utils";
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
			<input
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
					"w-full rounded-md border border-gray-200 bg-white px-6 py-10 shadow-[0_32px_60px_-34px_rgba(0,0,0,0.35)] transition-colors",
					"flex flex-col items-center justify-center text-center",
					disabled ? "opacity-50 cursor-not-allowed" : "cursor-pointer",
					isDragging ? "border-purple-400 bg-purple-50/30" : "hover:border-gray-300",
				)}
			>
				<div className="mb-4 flex items-center justify-center">
					<div className="rounded-md p-2">
						<Upload className="h-10 w-10 text-purple-500" />
					</div>
				</div>

				<div className="text-[20px] font-semibold leading-6">
					<span className="text-black">{label}</span>
				</div>

				<div className="mt-2 text-sm text-gray-600">
					{browseTextParts.before}
					<button
						type="button"
						onClick={(e) => {
							e.stopPropagation();
							openPicker();
						}}
						disabled={disabled}
						className="text-purple-500 hover:text-purple-600 font-medium"
					>
						{browseTextParts.link}
					</button>
					{browseTextParts.after}
				</div>
			</div>
		</div>
	);
}
