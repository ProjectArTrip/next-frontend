"use client";

import { useMutation, useQueryClient } from "@tanstack/react-query";
import { deleteCuration } from "@/entities/curation/api/delete-curation";

export function useDeleteCuration() {
    const qc = useQueryClient();
    return useMutation({
        mutationFn: (curationId: number) => deleteCuration(curationId),
        onSuccess: () => qc.invalidateQueries({ queryKey: ["curations"] }),
    });
}

export function useBulkDeleteCurations() {
    const qc = useQueryClient();
    return useMutation({
        mutationFn: (ids: number[]) => Promise.all(ids.map(deleteCuration)).then(() => undefined),
        onSuccess: () => qc.invalidateQueries({ queryKey: ["curations"] }),
    });
}