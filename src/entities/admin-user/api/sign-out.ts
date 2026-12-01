import { apiClient } from "@/shared/api/client";
import { ADMIN_USER_ENDPOINTS } from "@/entities/admin-user/api/endpoints";

export async function signOut(): Promise<void> {
    await apiClient.post(ADMIN_USER_ENDPOINTS.signOut);
}