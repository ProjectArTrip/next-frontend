"use client";

import type { ReviewListItem } from "@/entities/review/model/types";
import { ReviewActionButtons } from "@/features/review-moderation/ui/review-action-buttons";

interface ReviewActionsCellProps {
    review: ReviewListItem;
}

export function ReviewActionsCell({ review }: ReviewActionsCellProps) {
    return <ReviewActionButtons review={review} />;
}