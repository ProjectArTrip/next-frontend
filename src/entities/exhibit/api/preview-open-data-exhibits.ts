import { apiClient } from "@/shared/api/client";
import { EXHIBIT_ENDPOINTS } from "@/entities/exhibit/api/endpoints";
import { openDataExhibitPreviewSchema, type OpenDataExhibitPreview } from "@/entities/exhibit/model/types";

export function previewOpenDataExhibits(page: number, signal?: AbortSignal): Promise<OpenDataExhibitPreview> {
    return apiClient.get(EXHIBIT_ENDPOINTS.openDataPreview, {
        query: { page },
        schema: openDataExhibitPreviewSchema,
        signal,
    });
}