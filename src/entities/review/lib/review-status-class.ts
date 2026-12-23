import type { ReviewStatus } from "@/entities/review/model/types";

export const REVIEW_STATUS_CLASS: Record<ReviewStatus, string> = {
    PENDING: "bg-gray-100 text-text-tertiary",
    APPROVED: "bg-green-50 text-green-600",
    REJECTED: "bg-red-50 text-red-600",
};
