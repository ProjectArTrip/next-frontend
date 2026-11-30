import { apiClient } from "@/shared/api/client";
import { REVIEW_ENDPOINTS } from "@/entities/review/api/endpoints";

export async function rejectReview(reviewId: number, rejectionReason: string): Promise<void> {
    await apiClient.post(REVIEW_ENDPOINTS.reject(reviewId), { body: { rejectionReason } });
}
