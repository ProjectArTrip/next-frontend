import { apiClient } from "@/shared/api/client";
import { EXHIBIT_ENDPOINTS } from "@/entities/exhibit/api/endpoints";

export function downloadExhibitImportTemplate(): Promise<Blob> {
    return apiClient.getBlob(EXHIBIT_ENDPOINTS.importTemplate);
}