import { apiClient } from "@/shared/api/client";
import { REVIEW_ENDPOINTS } from "@/entities/review/api/endpoints";
import { reviewDetailSchema, type ReviewDetail } from "@/entities/review/model/types";

export function getReviewDetail(reviewId: number): Promise<ReviewDetail> {
    return apiClient.get(REVIEW_ENDPOINTS.detail(reviewId), { schema: reviewDetailSchema });
}
