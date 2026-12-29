"use client";

import { useQuery } from "@tanstack/react-query";
import { getBanners, type GetBannersParams } from "@/entities/banner/api/get-banners";

export function useBanners(params: GetBannersParams) {
    return useQuery({
        queryKey: ["banners", params],
        queryFn: ({ signal }) => getBanners(params, signal),
        placeholderData: (prev) => prev,
    });
}