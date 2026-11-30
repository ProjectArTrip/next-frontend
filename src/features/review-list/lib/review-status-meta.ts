import type { ReviewStatus } from "@/entities/review/model/types";

interface StatusMeta {
    label: string;
    className: string;
}

export const REVIEW_STATUS_META: Record<ReviewStatus, StatusMeta> = {
    PENDING: { label: "대기", className: "bg-gray-100 text-text-tertiary" },
    APPROVED: { label: "승인", className: "bg-green-50 text-green-600" },
    REJECTED: { label: "반려", className: "bg-red-50 text-red-600" },
};