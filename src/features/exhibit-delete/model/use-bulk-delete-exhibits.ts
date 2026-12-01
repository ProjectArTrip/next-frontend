"use client";

import { useMutation, useQueryClient } from "@tanstack/react-query";
import { bulkDeleteExhibits } from "../api/bulk-delete-exhibits";

export function useBulkDeleteExhibits() {
    const queryClient = useQueryClient();

    return useMutation({
        mutationFn: (exhibitIds: number[]) => bulkDeleteExhibits(exhibitIds),
        onSuccess: () => {
            queryClient.invalidateQueries({ queryKey: ["exhibits"] });
        },
    });
}