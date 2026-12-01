import { apiClient } from "@/shared/api/client";
import { NOTICE_ENDPOINTS } from "@/entities/notice/api/endpoints";
import {
    createNoticeResponseSchema,
    type CreateNoticeResponse,
    type NoticeDraft,
} from "@/entities/notice/model/types";

export function createNotice(draft: NoticeDraft): Promise<CreateNoticeResponse> {
    return apiClient.post(NOTICE_ENDPOINTS.create, { body: draft, schema: createNoticeResponseSchema });
}
