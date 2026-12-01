"use client";

import { useMutation, useQueryClient } from "@tanstack/react-query";
import { importExhibits } from "@/entities/exhibit/api/import-exhibits";
import type { ExhibitDraft } from "@/entities/exhibit/model/types";

export function useImportExhibits() {
    const queryClient = useQueryClient();
    return useMutation({
        mutationFn: (rows: ExhibitDraft[]) => importExhibits(rows),
        onSuccess: () => queryClient.invalidateQueries({ queryKey: ["exhibits"] }),
    });
}