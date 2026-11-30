"use client";

import { useMutation, useQueryClient } from "@tanstack/react-query";
import { createCuration } from "@/entities/curation/api/create-curation";
import { updateCuration } from "@/entities/curation/api/update-curation";
import type { CurationDraft } from "@/entities/curation/model/types";

export function useCreateCuration() {
    const qc = useQueryClient();
    return useMutation({
        mutationFn: (draft: CurationDraft) => createCuration(draft),
        onSuccess: () => qc.invalidateQueries({ queryKey: ["curations"] }),
    });
}

export function useUpdateCuration() {
    const qc = useQueryClient();
    return useMutation({
        mutationFn: (vars: { curationId: number; draft: CurationDraft }) => updateCuration(vars.curationId, vars.draft),
        onSuccess: () => qc.invalidateQueries({ queryKey: ["curations"] }),
    });
}