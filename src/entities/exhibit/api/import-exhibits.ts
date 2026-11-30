import { apiClient } from "@/shared/api/client";
import { EXHIBIT_ENDPOINTS } from "@/entities/exhibit/api/endpoints";
import { exhibitImportResultSchema, type ExhibitDraft, type ExhibitImportResult } from "@/entities/exhibit/model/types";

export function importExhibits(rows: ExhibitDraft[]): Promise<ExhibitImportResult> {
    return apiClient.post(EXHIBIT_ENDPOINTS.import, {
        body: { rows },
        schema: exhibitImportResultSchema,
    });
}