import { apiClient } from "@/shared/api/client";
import { EXHIBIT_ENDPOINTS } from "@/entities/exhibit/api/endpoints";
import { exhibitImportPreviewSchema, type ExhibitImportPreview } from "@/entities/exhibit/model/types";

export function previewExhibitImport(file: File, signal?: AbortSignal): Promise<ExhibitImportPreview> {
    const formData = new FormData();
    formData.append("file", file);
    return apiClient.post(EXHIBIT_ENDPOINTS.importPreview, {
        body: formData,
        schema: exhibitImportPreviewSchema,
        signal,
    });
}