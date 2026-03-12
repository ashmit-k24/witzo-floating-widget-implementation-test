"use client";

import type { ChangeEvent, ClipboardEvent, FormEvent } from "react";
import { useEffect, useState } from "react";
import * as Yup from "yup";

type LimitTarget = HTMLInputElement | HTMLTextAreaElement;
type LimitType = "characters" | "words";

interface UseCharacterLimitFieldOptions<T extends LimitTarget> {
	fieldLabel: string;
	maxLength: number;
	value: string;
	onValueChange: (value: string) => void;
	limitType?: LimitType;
	showHelperOnlyOnFocus?: boolean;
	onFocus?: () => void;
	onBlur?: () => void;
}

const getLimitLabel = (limitType: LimitType) => (limitType === "words" ? "words" : "characters");

const getLimitMessage = (fieldLabel: string, maxLength: number, limitType: LimitType) =>
	`${fieldLabel} must be ${maxLength} ${getLimitLabel(limitType)} or less`;

const countUnits = (value: string, limitType: LimitType) => {
	if (limitType === "words") {
		return value.trim() ? value.trim().split(/\s+/).length : 0;
	}

	return value.length;
};

const clampValue = (value: string, maxLength: number, limitType: LimitType) => {
	if (limitType === "characters") {
		return value.slice(0, maxLength);
	}

	const words = [...value.matchAll(/\S+/g)];
	if (words.length <= maxLength) return value;

	const lastAllowedWord = words[maxLength - 1];
	const endIndex = (lastAllowedWord.index ?? 0) + lastAllowedWord[0].length;
	return value.slice(0, endIndex);
};

const getValidationError = (
	fieldLabel: string,
	maxLength: number,
	limitType: LimitType,
	value: string,
): string | null => {
	try {
		if (limitType === "words") {
			if (countUnits(value, limitType) > maxLength) {
				throw new Yup.ValidationError(getLimitMessage(fieldLabel, maxLength, limitType));
			}
			return null;
		}

		Yup.string()
			.trim()
			.max(maxLength, getLimitMessage(fieldLabel, maxLength, limitType))
			.validateSync(value);
		return null;
	} catch (error) {
		if (error instanceof Yup.ValidationError) return error.message;
		return `${fieldLabel} is invalid.`;
	}
};

const buildNextValue = (element: LimitTarget, incomingText: string) => {
	const selectionStart = element.selectionStart ?? element.value.length;
	const selectionEnd = element.selectionEnd ?? element.value.length;
	return `${element.value.slice(0, selectionStart)}${incomingText}${element.value.slice(selectionEnd)}`;
};

export function useCharacterLimitField<T extends LimitTarget>({
	fieldLabel,
	maxLength,
	value,
	onValueChange,
	limitType = "characters",
	showHelperOnlyOnFocus = false,
	onFocus,
	onBlur,
}: UseCharacterLimitFieldOptions<T>) {
	const [error, setError] = useState<string | null>(null);
	const [isFocused, setIsFocused] = useState(false);

	useEffect(() => {
		setError(getValidationError(fieldLabel, maxLength, limitType, value));
	}, [fieldLabel, maxLength, limitType, value]);

	const handleChange = (nextValue: string) => {
		const cappedValue = clampValue(nextValue, maxLength, limitType);
		onValueChange(cappedValue);
		setError(getValidationError(fieldLabel, maxLength, limitType, cappedValue));
	};

	const handleBeforeInput = (event: FormEvent<T>) => {
		const nativeEvent = event.nativeEvent as InputEvent;
		const incomingText = nativeEvent.data ?? "";
		if (!incomingText) return;

		if (countUnits(buildNextValue(event.currentTarget, incomingText), limitType) > maxLength) {
			event.preventDefault();
			setError(getLimitMessage(fieldLabel, maxLength, limitType));
		}
	};

	const handlePaste = (event: ClipboardEvent<T>) => {
		const pastedText = event.clipboardData.getData("text");
		if (!pastedText) return;

		if (countUnits(buildNextValue(event.currentTarget, pastedText), limitType) > maxLength) {
			event.preventDefault();
			setError(getLimitMessage(fieldLabel, maxLength, limitType));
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
		helperText: error
			? `${error} (${countUnits(value, limitType)}/${maxLength})`
			: `${countUnits(value, limitType)}/${maxLength}`,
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
