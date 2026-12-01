import { apiClient } from "@/shared/api/client";
import { ADMIN_USER_ENDPOINTS } from "@/entities/admin-user/api/endpoints";
import { myProfileSchema, type MyProfile } from "@/entities/admin-user/model/types";

export async function getMyProfile(signal?: AbortSignal): Promise<MyProfile> {
    return apiClient.get(ADMIN_USER_ENDPOINTS.me, { schema: myProfileSchema, signal });
}