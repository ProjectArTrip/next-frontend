import { apiClient } from "@/shared/api/client";
import { REVIEW_ENDPOINTS } from "@/entities/review/api/endpoints";

export async function deleteReview(reviewId: number): Promise<void> {
    await apiClient.delete(REVIEW_ENDPOINTS.delete(reviewId));
}