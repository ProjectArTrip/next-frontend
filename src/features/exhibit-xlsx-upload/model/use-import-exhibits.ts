"use client";

import { useMutation, useQueryClient } from "@tanstack/react-query";
import { importExhibits, type ImportExhibitsOptions } from "@/entities/exhibit/api/import-exhibits";
import type { ExhibitDraft } from "@/entities/exhibit/model/types";

export function useImportExhibits(options?: ImportExhibitsOptions) {
    const queryClient = useQueryClient();
    return useMutation({
        mutationFn: (rows: ExhibitDraft[]) => importExhibits(rows, options),
        onSuccess: () => queryClient.invalidateQueries({ queryKey: ["exhibits"] }),
    });
}