"use client";

import { useMutation, useQueryClient } from "@tanstack/react-query";
import { deleteExhibit } from "@/features/exhibit-delete/api/delete-exhibit";

export function useDeleteExhibit() {
    const queryClient = useQueryClient();

    return useMutation({
        mutationFn: (exhibitId: number) => deleteExhibit(exhibitId),
        onSuccess: () => {
            queryClient.invalidateQueries({ queryKey: ["exhibits"]});
        }
    })
}