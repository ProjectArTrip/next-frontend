import { apiClient } from "@/shared/api/client";
import { CURATION_ENDPOINTS } from "@/entities/curation/api/endpoints";

export async function deleteCuration(curationId: number): Promise<void> {
    await apiClient.delete(CURATION_ENDPOINTS.delete(curationId));
}