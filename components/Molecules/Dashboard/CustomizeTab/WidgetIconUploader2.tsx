"use client";

import { Button } from "@/components/ui/button";
import {
	Dialog,
	DialogContent,
	DialogDescription,
	DialogFooter,
	DialogHeader,
	DialogTitle,
} from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { useUploadWidgetIcon } from "@/providers/widget";
import { Loader2, RotateCcw, RotateCw, Trash, Upload, X } from "lucide-react";
import { type ChangeEvent, useEffect, useMemo, useRef, useState } from "react";
import { toast } from "sonner";

interface WidgetIconUploaderProps {
	value?: string;
	onChange: (url: string) => void;
	disabled?: boolean;
}

interface LoadedImage {
	height: number;
	objectUrl: string;
	width: number;
}

const CROP_VIEW_SIZE = 150;
const EXPORT_SIZE = 512;
const ZOOM_MIN = 1;
const ZOOM_MAX = 3;
const ZOOM_STEP = 0.05;
const DEFAULT_ZOOM = 1.12;
const MAX_UPLOAD_SIZE_BYTES = 1024 * 1024;

const clamp = (value: number, min: number, max: number) => Math.min(max, Math.max(min, value));

const normalizeRotation = (value: number) => {
	const normalized = value % 360;
	return normalized < 0 ? normalized + 360 : normalized;
};

const getRotatedBounds = (width: number, height: number, rotation: number) => {
	const normalized = normalizeRotation(rotation);
	if (normalized === 90 || normalized === 270) {
		return { width: height, height: width };
	}

	return { width, height };
};

const loadImageDimensions = (objectUrl: string): Promise<LoadedImage> =>
	new Promise((resolve, reject) => {
		const image = document.createElement("img");
		image.onload = () => {
			resolve({
				objectUrl,
				width: image.naturalWidth,
				height: image.naturalHeight,
			});
		};
		image.onerror = () => reject(new Error("Failed to load selected image"));
		image.src = objectUrl;
	});

const canvasToBlob = (canvas: HTMLCanvasElement) =>
	new Promise<Blob>((resolve, reject) => {
		canvas.toBlob((blob) => {
			if (!blob) {
				reject(new Error("Failed to prepare cropped image"));
				return;
			}
			resolve(blob);
		}, "image/png");
	});

export default function WidgetIconUploader({ value, onChange, disabled = false }: WidgetIconUploaderProps) {
	const fileInputRef = useRef<HTMLInputElement>(null);
	const imageRef = useRef<HTMLImageElement>(null);
	const dragStartRef = useRef<{ offsetX: number; offsetY: number; startX: number; startY: number } | null>(null);

	const { mutateAsync: uploadWidgetIcon, isPending: isUploading } = useUploadWidgetIcon();

	const [isDialogOpen, setIsDialogOpen] = useState(false);
	const [sourceImage, setSourceImage] = useState<LoadedImage | null>(null);
	const [zoom, setZoom] = useState(1);
	const [rotation, setRotation] = useState(0);
	const [offsetX, setOffsetX] = useState(0);
	const [offsetY, setOffsetY] = useState(0);
	const [uploadError, setUploadError] = useState("");

	useEffect(() => {
		return () => {
			if (sourceImage?.objectUrl) {
				URL.revokeObjectURL(sourceImage.objectUrl);
			}
		};
	}, [sourceImage]);

	const baseImageSize = useMemo(() => {
		if (!sourceImage) return null;
		const fitScale = Math.max(CROP_VIEW_SIZE / sourceImage.width, CROP_VIEW_SIZE / sourceImage.height);
		return {
			width: sourceImage.width * fitScale,
			height: sourceImage.height * fitScale,
		};
	}, [sourceImage]);

	const clampOffsets = (nextOffsetX: number, nextOffsetY: number, nextZoom = zoom, nextRotation = rotation) => {
		if (!baseImageSize) {
			return { offsetX: 0, offsetY: 0 };
		}

		const rotatedBounds = getRotatedBounds(
			baseImageSize.width * nextZoom,
			baseImageSize.height * nextZoom,
			nextRotation,
		);
		const maxOffsetX = Math.max(0, (rotatedBounds.width - CROP_VIEW_SIZE) / 2);
		const maxOffsetY = Math.max(0, (rotatedBounds.height - CROP_VIEW_SIZE) / 2);

		return {
			offsetX: clamp(nextOffsetX, -maxOffsetX, maxOffsetX),
			offsetY: clamp(nextOffsetY, -maxOffsetY, maxOffsetY),
		};
	};

	const resetCropState = () => {
		setZoom(DEFAULT_ZOOM);
		setRotation(0);
		setOffsetX(0);
		setOffsetY(0);
	};

	const openFilePicker = () => {
		fileInputRef.current?.click();
	};

	const handleFileSelection = async (event: ChangeEvent<HTMLInputElement>) => {
		const file = event.target.files?.[0];
		if (!file) return;

		setUploadError("");

		if (!["image/png", "image/jpeg", "image/webp"].includes(file.type)) {
			toast.error("Upload a PNG, JPG, or WEBP image.");
			event.target.value = "";
			return;
		}

		if (file.size > MAX_UPLOAD_SIZE_BYTES) {
			setUploadError("Image size must be 1MB or less.");
			event.target.value = "";
			return;
		}

		try {
			const objectUrl = URL.createObjectURL(file);
			const loadedImage = await loadImageDimensions(objectUrl);

			if (sourceImage?.objectUrl) {
				URL.revokeObjectURL(sourceImage.objectUrl);
			}

			setSourceImage(loadedImage);
			resetCropState();
			setIsDialogOpen(true);
		} catch (error) {
			toast.error(error instanceof Error ? error.message : "Failed to load image");
		} finally {
			event.target.value = "";
		}
	};

	const handleZoomChange = (nextZoomValue: number) => {
		const nextZoom = clamp(nextZoomValue, ZOOM_MIN, ZOOM_MAX);
		const nextOffsets = clampOffsets(offsetX, offsetY, nextZoom, rotation);
		setZoom(nextZoom);
		setOffsetX(nextOffsets.offsetX);
		setOffsetY(nextOffsets.offsetY);
	};

	const handleRotate = (delta: number) => {
		const nextRotation = normalizeRotation(rotation + delta);
		const nextOffsets = clampOffsets(offsetX, offsetY, zoom, nextRotation);
		setRotation(nextRotation);
		setOffsetX(nextOffsets.offsetX);
		setOffsetY(nextOffsets.offsetY);
	};

	const handlePointerDown = (event: React.PointerEvent<HTMLDivElement>) => {
		if (disabled || !sourceImage) return;
		dragStartRef.current = {
			startX: event.clientX,
			startY: event.clientY,
			offsetX,
			offsetY,
		};
		event.currentTarget.setPointerCapture(event.pointerId);
	};

	const handlePointerMove = (event: React.PointerEvent<HTMLDivElement>) => {
		if (!dragStartRef.current) return;

		const deltaX = event.clientX - dragStartRef.current.startX;
		const deltaY = event.clientY - dragStartRef.current.startY;
		const nextOffsets = clampOffsets(dragStartRef.current.offsetX + deltaX, dragStartRef.current.offsetY + deltaY);
		setOffsetX(nextOffsets.offsetX);
		setOffsetY(nextOffsets.offsetY);
	};

	const handlePointerUp = (event: React.PointerEvent<HTMLDivElement>) => {
		dragStartRef.current = null;
		if (event.currentTarget.hasPointerCapture(event.pointerId)) {
			event.currentTarget.releasePointerCapture(event.pointerId);
		}
	};

	const handleRemove = () => {
		onChange("");
	};

	const handleDialogOpenChange = (open: boolean) => {
		if (!open && isUploading) return;
		setIsDialogOpen(open);
		if (!open) {
			dragStartRef.current = null;
		}
	};

	const handleCropAndUpload = async () => {
		if (!sourceImage || !baseImageSize || !imageRef.current) return;

		try {
			const canvas = document.createElement("canvas");
			canvas.width = EXPORT_SIZE;
			canvas.height = EXPORT_SIZE;
			const context = canvas.getContext("2d");
			if (!context) {
				throw new Error("Failed to prepare image editor");
			}

			const exportScale = EXPORT_SIZE / CROP_VIEW_SIZE;
			context.clearRect(0, 0, EXPORT_SIZE, EXPORT_SIZE);
			context.save();
			context.beginPath();
			context.arc(EXPORT_SIZE / 2, EXPORT_SIZE / 2, EXPORT_SIZE / 2, 0, Math.PI * 2);
			context.closePath();
			context.clip();
			context.translate(EXPORT_SIZE / 2 + offsetX * exportScale, EXPORT_SIZE / 2 + offsetY * exportScale);
			context.rotate((rotation * Math.PI) / 180);
			context.drawImage(
				imageRef.current,
				(-baseImageSize.width * zoom * exportScale) / 2,
				(-baseImageSize.height * zoom * exportScale) / 2,
				baseImageSize.width * zoom * exportScale,
				baseImageSize.height * zoom * exportScale,
			);
			context.restore();

			const blob = await canvasToBlob(canvas);
			const uploadedFile = new File([blob], "widget-icon.png", { type: "image/png" });
			const uploadedIcon = await uploadWidgetIcon(uploadedFile);
			onChange(uploadedIcon.url);
			setIsDialogOpen(false);
			toast.success("Widget icon uploaded");
		} catch (error) {
			toast.error(error instanceof Error ? error.message : "Failed to upload widget icon");
		}
	};

	const imageTransformStyle =
		sourceImage && baseImageSize
			? {
					width: `${baseImageSize.width}px`,
					height: `${baseImageSize.height}px`,
					transform: `translate(calc(-50% + ${offsetX}px), calc(-50% + ${offsetY}px)) rotate(${rotation}deg) scale(${zoom})`,
					transformOrigin: "center center" as const,
				}
			: undefined;

	return (
		<div className="space-y-3">
			<input
				ref={fileInputRef}
				type="file"
				accept="image/png,image/jpeg,image/webp"
				className="hidden"
				onChange={handleFileSelection}
			/>

			<div className="rounded-[10px] border border-dashed border-black/20 p-4">
				<div className="flex flex-col md:flex-row items-start gap-4">
					<div className="flex h-16 w-16 shrink-0 items-center justify-center overflow-hidden rounded-full shadow-sm ring-1 ring-slate-200">
						{value ? (
							// eslint-disable-next-line @next/next/no-img-element -- small user-uploaded preview; next/image not beneficial here
							<img src={value} alt="Widget icon preview" className="h-full w-full object-cover" />
						) : (
							<div className="flex h-full w-full items-center justify-center rounded-full text-white bg-black">
								<Upload className="h-5 w-5" />
							</div>
						)}
					</div>
					<div className="flex-1 space-y-2">
						<div>
							<h6 className="text-base text-[#202224]">Shared Widget Icon</h6>
							<p className="text-sm text-[#202224] pt-3">
								Upload one image. It will be used for the launcher, header, intro card, and bot avatar.
							</p>
							<p className="text-sm text-[#202224] pt-1">
								<span className="text-black font-bold">Recommended:</span> Use 40px x 40px & 1:1 aspect ratio image up
								to 1MB.
							</p>
						</div>
						<div className="flex flex-wrap gap-2">
							<Button
								type="button"
								variant="outline"
								onClick={openFilePicker}
								disabled={disabled || isUploading}
								className="border-slate-300 shadow-none! hover:shadow! hover:border-slate-300 dark:bg-black bg-white text-black dark:text-white dark:hover:text-white hover:bg-white-50/5"
							>
								<Upload className="h-4 w-4" />
								{value ? "Replace Image" : "Upload Image"}
							</Button>
							{value ? (
								<Button
									type="button"
									variant="outline"
									onClick={handleRemove}
									disabled={disabled || isUploading}
									className="border-slate-300 shadow-none! hover:shadow! hover:border-slate-300 dark:bg-black bg-white text-red-600 hover:bg-red-50  hover:text-red-500 hover:bg-white-50/5"
								>
									<Trash className="mr-1 h-4 w-4" />
									Remove
								</Button>
							) : null}
						</div>
						{uploadError ? <p className="text-xs text-amber-400">{uploadError}</p> : null}
					</div>
				</div>
			</div>

			<Dialog open={isDialogOpen} onOpenChange={handleDialogOpenChange}>
				<DialogContent className="max-w-3xl" showCloseButton={!isUploading}>
					<DialogHeader>
						<DialogTitle>Crop Widget Icon</DialogTitle>
						<DialogDescription>
							Move, zoom, and rotate the image. The saved result will be used everywhere in the widget.
						</DialogDescription>
					</DialogHeader>

					<div className="grid gap-6 lg:grid-cols-[minmax(0,1fr)_260px]">
						<div className="flex items-center justify-center">
							<div
								className="relative rounded-full border border-slate-200 bg-slate-100 shadow-[0_18px_50px_rgba(15,23,42,0.22)]"
								style={{
									width: CROP_VIEW_SIZE,
									height: CROP_VIEW_SIZE,
									aspectRatio: "1 / 1",
									touchAction: "none",
									clipPath: "circle(50% at 50% 50%)",
								}}
								onPointerDown={handlePointerDown}
								onPointerMove={handlePointerMove}
								onPointerUp={handlePointerUp}
								onPointerCancel={handlePointerUp}
							>
								<div className="absolute inset-0 overflow-hidden rounded-full">
									{sourceImage && baseImageSize ? (
										<>
											{/* eslint-disable-next-line @next/next/no-img-element -- blob objectUrl; ref required for canvas drawing */}
											<img
												ref={imageRef}
												src={sourceImage.objectUrl}
												alt="Crop source"
												draggable={false}
												className="absolute left-1/2 top-1/2 max-w-none select-none"
												style={imageTransformStyle}
											/>
										</>
									) : null}
								</div>
								<div
									className="pointer-events-none absolute inset-0 rounded-full ring-999 ring-black/45"
									style={{ clipPath: "circle(50% at 50% 50%)" }}
								/>
								<div
									className="pointer-events-none absolute inset-0 rounded-full border border-white/80 shadow-[0_0_0_9999px_rgba(2,6,23,0.45)]"
									style={{ clipPath: "circle(50% at 50% 50%)" }}
								/>
							</div>
						</div>

						<div className="space-y-5">
							<div className="space-y-2">
								<Label variant="auth" className="text-black">
									Live Preview
								</Label>
								<div className="flex h-24 w-24 items-center justify-center overflow-hidden rounded-full border border-slate-200 bg-slate-100 shadow-sm">
									{sourceImage && baseImageSize ? (
										<div className="relative h-full w-full overflow-hidden rounded-full">
											{/* eslint-disable-next-line @next/next/no-img-element -- blob objectUrl cannot be optimized */}
											<img
												src={sourceImage.objectUrl}
												alt="Final icon preview"
												draggable={false}
												className="absolute left-1/2 top-1/2 max-w-none select-none"
												style={{
													...imageTransformStyle,
													width: `${(baseImageSize.width / CROP_VIEW_SIZE) * 96}px`,
													height: `${(baseImageSize.height / CROP_VIEW_SIZE) * 96}px`,
													transform: `translate(calc(-50% + ${(offsetX / CROP_VIEW_SIZE) * 96}px), calc(-50% + ${(offsetY / CROP_VIEW_SIZE) * 96}px)) rotate(${rotation}deg) scale(${zoom})`,
												}}
											/>
										</div>
									) : (
										<Upload className="h-5 w-5 text-slate-400" />
									)}
								</div>
							</div>

							<div className="space-y-2">
								<Label htmlFor="widgetIconZoom" variant="auth" className="dark:text-white">
									Zoom
								</Label>
								<Input
									id="widgetIconZoom"
									type="range"
									min={ZOOM_MIN}
									max={ZOOM_MAX}
									step={ZOOM_STEP}
									value={zoom}
									onChange={(event) => handleZoomChange(Number(event.target.value))}
									className="px-0"
								/>
								<p className="text-xs dark:text-white">{zoom.toFixed(2)}x</p>
							</div>

							<div className="space-y-2">
								<Label variant="auth" className="dark:text-white">
									Rotate
								</Label>
								<div className="flex gap-2">
									<Button
										type="button"
										variant="outline"
										onClick={() => handleRotate(-90)}
										disabled={isUploading}
										className="border-slate-300 bg-white dark:bg-black hover:bg-gray-50 text-VariantBlack dark:text-white"
									>
										<RotateCcw className="mr-2 h-4 w-4" />
										Left
									</Button>
									<Button
										type="button"
										variant="outline"
										onClick={() => handleRotate(90)}
										disabled={isUploading}
										className="border-slate-300 bg-white dark:bg-black hover:bg-gray-50 text-VariantBlack dark:text-white"
									>
										<RotateCw className="mr-2 h-4 w-4" />
										Right
									</Button>
								</div>
							</div>

							<div className="rounded-2xl dark:bg-black border border-black/50 dark:border-white dark:text-white p-4 text-xs text-VariantBlack">
								<span className="font-bold mb-1 inline-block">Best results:</span>
								<br />
								Use a 1:1 (square) image, ideally 40 × 40 px, under 1 MB. PNG with a transparent background is
								recommended.
							</div>
						</div>
					</div>

					<DialogFooter>
						<Button
							type="button"
							variant="outline"
							onClick={() => setIsDialogOpen(false)}
							disabled={isUploading}
							className="border-slate-300 px-6! rounded-full bg-white shadow-none! hover:bg-gray-50 text-VariantBlack dark:text-white"
						>
							Cancel
						</Button>
						<Button
							type="button"
							variant="default"
							className="px-6!"
							onClick={handleCropAndUpload}
							disabled={!sourceImage || isUploading}
						>
							{isUploading ? <Loader2 className="mr-2 h-4 w-4 animate-spin" /> : <Upload className="mr-1 h-4 w-4" />}
							Submit
						</Button>
					</DialogFooter>
				</DialogContent>
			</Dialog>
		</div>
	);
}
