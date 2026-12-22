import { apiClient } from "@/shared/api/client";
import { BANNER_ENDPOINTS } from "@/entities/banner/api/endpoints";

export async function deleteBanner(bannerId: number): Promise<void> {
    await apiClient.delete(BANNER_ENDPOINTS.delete(bannerId));
}