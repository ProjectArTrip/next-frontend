import { apiClient } from "@/shared/api/client";
import { EXHIBIT_ENDPOINTS } from "@/entities/exhibit/api/endpoints";

export async function deleteExhibit(exhibitId: number): Promise<void> {
    await apiClient.delete(EXHIBIT_ENDPOINTS.delete(exhibitId))
}