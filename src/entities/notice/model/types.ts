import { z } from "zod";
import { pageSchema, type Page } from "@/shared/api/types";

export interface NoticeListItem {
    noticeId: number;
    title: string;
    content: string;
    createdAt: string;
}

export type NoticeListResponse = Page<NoticeListItem>;

export interface NoticeDraft {
    title: string;
    content: string;
}

export interface CreateNoticeResponse {
    noticeId: number;
    pushUserCount: number;
    message: string;
}

const noticeListItemSchema: z.ZodType<NoticeListItem> = z.object({
    noticeId: z.number(),
    title: z.string(),
    content: z.string(),
    createdAt: z.string(),
});

export const noticeListSchema = pageSchema(noticeListItemSchema);

export const createNoticeResponseSchema: z.ZodType<CreateNoticeResponse> = z.object({
    noticeId: z.number(),
    pushUserCount: z.number(),
    message: z.string(),
});
