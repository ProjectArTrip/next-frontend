import { apiClient } from "@/shared/api/client";
import { CURATION_ENDPOINTS } from "@/entities/curation/api/endpoints";
import { curationListSchema, type CurationListResponse } from "@/entities/curation/model/types";

export interface GetCurationsParams {
    page?: number;
    size?: number;
    keyword?: string;
    active?: boolean;
    startDate?: string;
    endDate?: string;
}

const DEFAULT_PAGE_SIZE = 10;

export function getCurations(params: GetCurationsParams = {}): Promise<CurationListResponse> {
    return apiClient.get(CURATION_ENDPOINTS.list, {
        query: {
            page: (params.page ?? 1) - 1,
            size: params.size ?? DEFAULT_PAGE_SIZE,
            keyword: params.keyword,
            active: params.active,
            startDate: params.startDate,
            endDate: params.endDate,
        },
        schema: curationListSchema,
    });
}
