import type { ReviewStatus } from "@/entities/review/model/types";
import type { DropdownOption } from "@/shared/ui/filter-dropdown";

export const REVIEW_STATUS_OPTIONS: DropdownOption<ReviewStatus>[] = [
    { value: undefined, label: "전체 상태" },
    { value: "PENDING", label: "대기" },
    { value: "APPROVED", label: "승인" },
    { value: "REJECTED", label: "반려" },
];

export type StampIssuedFilter = "issued" | "notIssued";
