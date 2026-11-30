import { apiClient } from "@/shared/api/client";
import { NOTICE_ENDPOINTS } from "@/entities/notice/api/endpoints";

export async function deleteNotice(noticeId: number): Promise<void> {
    await apiClient.delete(NOTICE_ENDPOINTS.delete(noticeId));
}