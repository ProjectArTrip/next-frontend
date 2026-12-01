import { apiClient } from "@/shared/api/client";
import { NOTICE_ENDPOINTS } from "@/entities/notice/api/endpoints";
import { noticeListSchema, type NoticeListResponse } from "@/entities/notice/model/types";

export interface GetNoticesParams {
    page?: number;
    size?: number;
}

const DEFAULT_PAGE_SIZE = 10;

export function getNotices(params: GetNoticesParams = {}): Promise<NoticeListResponse> {
    return apiClient.get(NOTICE_ENDPOINTS.list, {
        query: {
            page: (params.page ?? 1) - 1,
            size: params.size ?? DEFAULT_PAGE_SIZE,
        },
        schema: noticeListSchema,
    });
}
