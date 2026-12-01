"use client";

import { useQuery } from "@tanstack/react-query";
import { getReviews, type GetReviewsParams } from "@/entities/review/api/get-reviews";

export function useReviews(params: GetReviewsParams = {}) {
    return useQuery({
        queryKey: ["reviews", params],
        queryFn: () => getReviews(params),
        placeholderData: (previous) => previous,
    });
}