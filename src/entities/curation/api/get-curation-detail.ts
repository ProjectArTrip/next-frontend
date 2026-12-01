import { apiClient } from "@/shared/api/client";
import { CURATION_ENDPOINTS } from "@/entities/curation/api/endpoints";
import { curationDetailSchema, type CurationDetail } from "@/entities/curation/model/types";

export function getCurationDetail(curationId: number): Promise<CurationDetail> {
    return apiClient.get(CURATION_ENDPOINTS.detail(curationId), { schema: curationDetailSchema });
}
