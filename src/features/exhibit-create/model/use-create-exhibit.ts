"use client";

import { useMutation, useQueryClient } from "@tanstack/react-query";
import { createExhibit } from "@/entities/exhibit/api/create-exhibit";

export function useCreateExhibit() {
    const queryClient = useQueryClient();
    return useMutation({
        mutationFn: createExhibit,
        onSuccess: () => {
            queryClient.invalidateQueries({ queryKey: ["exhibits"] });
        },
    });
}