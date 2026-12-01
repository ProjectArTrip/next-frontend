"use client";

import {
    updateExhibit,
    type UpdateExhibitPayload
} from "@/entities/exhibit/api/update-exhibit";
import { useMutation, useQueryClient } from "@tanstack/react-query";

export function useUpdateExhibit(exhibitId: number) {
    const queryClient = useQueryClient();

    return useMutation({
        mutationFn: (payload: UpdateExhibitPayload) => updateExhibit(exhibitId, payload),
        onSuccess: () => {
            queryClient.invalidateQueries({ queryKey: ["exhibits"] });
            queryClient.invalidateQueries({ queryKey: ["exhibit", exhibitId] });
        },
    });
}