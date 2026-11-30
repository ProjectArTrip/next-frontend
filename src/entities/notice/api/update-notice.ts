import { apiClient } from "@/shared/api/client";
import { NOTICE_ENDPOINTS } from "@/entities/notice/api/endpoints";
import type { NoticeDraft } from "@/entities/notice/model/types";

export async function updateNotice(noticeId: number, draft: NoticeDraft): Promise<void> {
    await apiClient.patch(NOTICE_ENDPOINTS.update(noticeId), { body: draft });
}
