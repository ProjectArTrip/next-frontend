"use client";

import { useMutation, useQueryClient } from "@tanstack/react-query";
import { changeBannerActive } from "@/entities/banner/api/change-banner-active";
import { deleteBanner } from "@/entities/banner/api/delete-banner";

export function useDeleteBanner() {
    const qc = useQueryClient();
    return useMutation({
        mutationFn: (bannerId: number) => deleteBanner(bannerId),
        onSuccess: () => qc.invalidateQueries({ queryKey: ["banners"] }),
    });
}

export function useChangeBannerActive(bannerId: number) {
    const qc = useQueryClient();
    return useMutation({
        mutationFn: (active: boolean) => changeBannerActive(bannerId, active),
        onSuccess: () => qc.invalidateQueries({ queryKey: ["banners"] }),
    });
}