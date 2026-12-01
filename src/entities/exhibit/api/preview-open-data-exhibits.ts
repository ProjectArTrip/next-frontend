import { apiClient } from "@/shared/api/client";
import { EXHIBIT_ENDPOINTS } from "@/entities/exhibit/api/endpoints";
import { exhibitImportPreviewSchema, type ExhibitImportPreview } from "@/entities/exhibit/model/types";

export function previewOpenDataExhibits(page: number, signal?: AbortSignal): Promise<ExhibitImportPreview> {
    return apiClient.get(EXHIBIT_ENDPOINTS.openDataPreview, {
        query: { page },
        schema: exhibitImportPreviewSchema,
        signal,
    });
}