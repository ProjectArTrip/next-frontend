"use client";

import { useMutation, useQueryClient } from "@tanstack/react-query";
import { createBanner } from "@/entities/banner/api/create-banner";
import { updateBanner } from "@/entities/banner/api/update-banner";
import { deleteBanner } from "@/entities/banner/api/delete-banner";
import type { BannerDraft } from "@/entities/banner/model/types";

export function useCreateBanner() {
    const qc = useQueryClient();
    return useMutation({
        mutationFn: (draft: BannerDraft) => createBanner(draft),
        onSuccess: () => qc.invalidateQueries({ queryKey: ["banners"] }),
    });
}

export function useUpdateBanner() {
    const qc = useQueryClient();
    return useMutation({
        mutationFn: (vars: { bannerId: number; draft: BannerDraft }) => updateBanner(vars.bannerId, vars.draft),
        onSuccess: () => qc.invalidateQueries({ queryKey: ["banners"] }),
    });
}

export function useDeleteBanner() {
    const qc = useQueryClient();
    return useMutation({
        mutationFn: (bannerId: number) => deleteBanner(bannerId),
        onSuccess: () => qc.invalidateQueries({ queryKey: ["banners"] }),
    });
}