import { apiClient } from "@/shared/api/client";
import { REVIEW_ENDPOINTS } from "@/entities/review/api/endpoints";
import {
    reviewListSchema,
    type ReviewListResponse,
    type ReviewSortField,
    type ReviewStatus,
} from "@/entities/review/model/types";
import type { SortDirection } from "@/shared/api/types";

export interface GetReviewsParams {
    page?: number;
    size?: number;
    sort?: ReviewSortField;
    direction?: SortDirection;
    keyword?: string;
    status?: ReviewStatus;
    userId?: number;
    startDate?: string;
    endDate?: string;
}

const DEFAULT_PAGE_SIZE = 20;

export function getReviews(params: GetReviewsParams = {}): Promise<ReviewListResponse> {
    return apiClient.get(REVIEW_ENDPOINTS.list, {
        query: {
            page: (params.page ?? 1) - 1,
            size: params.size ?? DEFAULT_PAGE_SIZE,
            sort: params.sort,
            direction: params.direction,
            keyword: params.keyword,
            status: params.status,
            startDate: params.startDate,
            endDate: params.endDate,
        },
        schema: reviewListSchema,
    });
}
