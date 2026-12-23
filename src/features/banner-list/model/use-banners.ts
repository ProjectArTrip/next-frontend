"use client";

import { useQuery } from "@tanstack/react-query";
import { getBanners, type GetBannersParams } from "@/entities/banner/api/get-banners";

export function useBanners(params: GetBannersParams) {
    return useQuery({
        queryKey: ["banners", params],
        queryFn: ({ signal }) => getBanners(params, signal),
        // 페이지를 넘길 때 표가 비었다가 다시 그려지지 않게 이전 페이지를 잠시 보여 준다
        placeholderData: (prev) => prev,
    });
}