import { frontendAxios } from "@/config/axios";
import { User } from "@/types/auth";
import { useMutation } from "@tanstack/react-query";

async function updateOnboardingStep(step: number): Promise<User | undefined> {
	const response = await frontendAxios.put<{ success: boolean; user?: User }>("/auth/onboarding", { step });
	return response.data?.user;
}

export function useUpdateOnboarding() {
	return useMutation({
		mutationFn: updateOnboardingStep,
	});
}
