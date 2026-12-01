import { apiClient } from "@/shared/api/client";
import { REVIEW_ENDPOINTS } from "@/entities/review/api/endpoints";

export async function approveReview(reviewId: number): Promise<void> {
    await apiClient.post(REVIEW_ENDPOINTS.approve(reviewId));
}