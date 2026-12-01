"use client";

import { useMutation, useQueryClient } from "@tanstack/react-query";
import { approveReview } from "@/entities/review/api/approve-review";
import { rejectReview } from "@/entities/review/api/reject-review";
import { deleteReview } from "@/entities/review/api/delete-review";

export function useApproveReview() {
    const queryClient = useQueryClient();
    return useMutation({
        mutationFn: (reviewId: number) => approveReview(reviewId),
        onSuccess: () => queryClient.invalidateQueries({ queryKey: ["reviews"] }),
    });
}

export function useRejectReview() {
    const queryClient = useQueryClient();
    return useMutation({
        mutationFn: (vars: { reviewId: number; rejectionReason: string }) =>
            rejectReview(vars.reviewId, vars.rejectionReason),
        onSuccess: () => queryClient.invalidateQueries({ queryKey: ["reviews"] }),
    });
}

export function useDeleteReview() {
    const queryClient = useQueryClient();
    return useMutation({
        mutationFn: (reviewId: number) => deleteReview(reviewId),
        onSuccess: () => queryClient.invalidateQueries({ queryKey: ["reviews"] }),
    });
}