export const SUPPORTED_DOCUMENT_EXTENSIONS = [".pdf", ".doc", ".docx", ".xls", ".xlsx", ".csv", ".txt"] as const;

export const DOCUMENT_UPLOAD_ACCEPT = SUPPORTED_DOCUMENT_EXTENSIONS.join(",");

export const UNSUPPORTED_DOCUMENT_TYPE_MESSAGE =
	"Unsupported file type. Please upload only PDF, DOC, DOCX, XLS, XLSX, CSV, or TXT files.";

const getFileExtension = (filename: string): string => {
	const lastDotIndex = filename.lastIndexOf(".");
	if (lastDotIndex < 0) return "";
	return filename.slice(lastDotIndex).toLowerCase();
};

export const isSupportedDocumentFile = (file: File): boolean => {
	const extension = getFileExtension(file.name);
	return SUPPORTED_DOCUMENT_EXTENSIONS.includes(extension as (typeof SUPPORTED_DOCUMENT_EXTENSIONS)[number]);
};

export const splitSupportedDocumentFiles = (files: File[]) => {
	const validFiles: File[] = [];
	const invalidFiles: File[] = [];

	files.forEach((file) => {
		if (isSupportedDocumentFile(file)) {
			validFiles.push(file);
		} else {
			invalidFiles.push(file);
		}
	});

	return { validFiles, invalidFiles };
};
