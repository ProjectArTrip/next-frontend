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

// shortcut: 백엔드에 공지사항 관리자 API가 아직 없어 기존 프론트 타입을 그대로 옮겼다. 백엔드 라우트가 생기면 응답과 대조한다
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
