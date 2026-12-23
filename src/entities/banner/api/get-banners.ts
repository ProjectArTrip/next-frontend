import { apiClient } from "@/shared/api/client";
import { BANNER_ENDPOINTS } from "@/entities/banner/api/endpoints";
import { bannerListSchema, type BannerListResponse } from "@/entities/banner/model/types";

export interface GetBannersParams {
    page: number;
    size: number;
}

export function getBanners(params: GetBannersParams, signal?: AbortSignal): Promise<BannerListResponse> {
    return apiClient.get(BANNER_ENDPOINTS.list, {
        query: { page: params.page - 1, size: params.size },
        schema: bannerListSchema,
        signal,
    });
}