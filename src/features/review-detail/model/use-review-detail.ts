"use client";

import { useQuery } from "@tanstack/react-query";
import { getReviewDetail } from "@/entities/review/api/get-review-detail";

export function useReviewDetail(reviewId: number) {
    return useQuery({
        queryKey: ["review", reviewId],
        queryFn: () => getReviewDetail(reviewId),
        staleTime: 30 * 1000,
    });
}