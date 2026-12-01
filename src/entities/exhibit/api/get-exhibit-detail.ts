import { apiClient } from "@/shared/api/client";
import { EXHIBIT_ENDPOINTS } from "@/entities/exhibit/api/endpoints";
import { exhibitDetailSchema, type ExhibitDetail } from "@/entities/exhibit/model/types";

export function getExhibitDetail(exhibitId: number): Promise<ExhibitDetail> {
    return apiClient.get(EXHIBIT_ENDPOINTS.detail(exhibitId), { schema: exhibitDetailSchema });
}
