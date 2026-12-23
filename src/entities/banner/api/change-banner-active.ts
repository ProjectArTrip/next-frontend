import { apiClient } from "@/shared/api/client";
import { BANNER_ENDPOINTS } from "@/entities/banner/api/endpoints";

export async function changeBannerActive(bannerId: number, active: boolean): Promise<void> {
    await apiClient.patch(BANNER_ENDPOINTS.active(bannerId), { body: { active } });
}