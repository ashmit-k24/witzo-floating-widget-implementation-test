"use client";

import type { ChangeEvent, ClipboardEvent, FormEvent } from "react";
import { useEffect, useState } from "react";
import * as Yup from "yup";

type LimitTarget = HTMLInputElement | HTMLTextAreaElement;

interface UseCharacterLimitFieldOptions<T extends LimitTarget> {
	fieldLabel: string;
	maxLength: number;
	value: string;
	onValueChange: (value: string) => void;
	showHelperOnlyOnFocus?: boolean;
	onFocus?: () => void;
	onBlur?: () => void;
}

const getCharacterLimitMessage = (fieldLabel: string, maxLength: number) =>
	`${fieldLabel} must be ${maxLength} characters or less`;

const getValidationError = (fieldLabel: string, maxLength: number, value: string): string | null => {
	try {
		Yup.string().trim().max(maxLength, getCharacterLimitMessage(fieldLabel, maxLength)).validateSync(value);
		return null;
	} catch (error) {
		if (error instanceof Yup.ValidationError) return error.message;
		return `${fieldLabel} is invalid.`;
	}
};

const willExceedCharacterLimit = (element: LimitTarget, incomingText: string, maxLength: number) => {
	const selectionStart = element.selectionStart ?? element.value.length;
	const selectionEnd = element.selectionEnd ?? element.value.length;
	const nextLength = element.value.length - (selectionEnd - selectionStart) + incomingText.length;
	return nextLength > maxLength;
};

export function useCharacterLimitField<T extends LimitTarget>({
	fieldLabel,
	maxLength,
	value,
	onValueChange,
	showHelperOnlyOnFocus = false,
	onFocus,
	onBlur,
}: UseCharacterLimitFieldOptions<T>) {
	const [error, setError] = useState<string | null>(null);
	const [isFocused, setIsFocused] = useState(false);

	useEffect(() => {
		setError(getValidationError(fieldLabel, maxLength, value));
	}, [fieldLabel, maxLength, value]);

	const handleChange = (nextValue: string) => {
		const cappedValue = nextValue.slice(0, maxLength);
		onValueChange(cappedValue);
		setError(getValidationError(fieldLabel, maxLength, cappedValue));
	};

	const handleBeforeInput = (event: FormEvent<T>) => {
		const nativeEvent = event.nativeEvent as InputEvent;
		const incomingText = nativeEvent.data ?? "";
		if (!incomingText) return;

		if (willExceedCharacterLimit(event.currentTarget, incomingText, maxLength)) {
			event.preventDefault();
			setError(getCharacterLimitMessage(fieldLabel, maxLength));
		}
	};

	const handlePaste = (event: ClipboardEvent<T>) => {
		const pastedText = event.clipboardData.getData("text");
		if (!pastedText) return;

		if (willExceedCharacterLimit(event.currentTarget, pastedText, maxLength)) {
			event.preventDefault();
			setError(getCharacterLimitMessage(fieldLabel, maxLength));
		}
	};

	const handleFocus = () => {
		setIsFocused(true);
		onFocus?.();
	};

	const handleBlur = () => {
		setIsFocused(false);
		onBlur?.();
	};

	return {
		error,
		helperText: error ? `${error} (${value.length}/${maxLength})` : `${value.length}/${maxLength}`,
		showHelper: showHelperOnlyOnFocus ? isFocused : true,
		isWarning: Boolean(error),
		inputProps: {
			maxLength,
			onBeforeInput: handleBeforeInput,
			onPaste: handlePaste,
			onFocus: handleFocus,
			onBlur: handleBlur,
			onChange: (event: ChangeEvent<T>) => handleChange(event.target.value),
		},
	};
}
