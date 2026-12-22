import { z } from "zod";
import { pageSchema, type Page } from "@/shared/api/types";

export const REVIEW_STATUSES = ["PENDING", "APPROVED", "REJECTED"] as const;

export type ReviewStatus = (typeof REVIEW_STATUSES)[number];

export type ReviewSortField = "createdAt" | "visitDate";

export interface ReviewListItem {
    reviewId: number;
    status: ReviewStatus;
    rejectionReason: string | null;
    rejectedAt: string | null;
    userId: number;
    nickname: string;
    exhibitId: number;
    exhibitTitle: string;
    content: string;
    visitDate: string;
    createdAt: string;
    updatedAt: string;
    stampIssued: boolean;
    imageUrls: string[];
}

export type ReviewDetail = ReviewListItem;

export type ReviewListResponse = Page<ReviewListItem>;

// shortcut: 백엔드에 리뷰 관리자 API가 아직 없어 기존 프론트 타입을 그대로 옮겼다. 백엔드 라우트가 생기면 응답과 대조한다
export const reviewDetailSchema: z.ZodType<ReviewDetail> = z.object({
    reviewId: z.number(),
    status: z.enum(REVIEW_STATUSES),
    rejectionReason: z.string().nullable(),
    rejectedAt: z.string().nullable(),
    userId: z.number(),
    nickname: z.string(),
    exhibitId: z.number(),
    exhibitTitle: z.string(),
    content: z.string(),
    visitDate: z.string(),
    createdAt: z.string(),
    updatedAt: z.string(),
    stampIssued: z.boolean(),
    imageUrls: z.array(z.string()),
});

export const reviewListSchema = pageSchema(reviewDetailSchema);
