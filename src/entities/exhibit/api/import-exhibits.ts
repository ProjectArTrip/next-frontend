import { apiClient } from "@/shared/api/client";
import { EXHIBIT_ENDPOINTS } from "@/entities/exhibit/api/endpoints";
import { exhibitImportResultSchema, type ExhibitDraft, type ExhibitImportResult } from "@/entities/exhibit/model/types";

const IMPORT_TIMEOUT_MS = 60_000;

export interface ImportExhibitsOptions {
    skipInvalid?: boolean;
}

export function importExhibits(
    rows: ExhibitDraft[],
    { skipInvalid = false }: ImportExhibitsOptions = {},
): Promise<ExhibitImportResult> {
    return apiClient.post(EXHIBIT_ENDPOINTS.import, {
        body: { rows, skipInvalid },
        schema: exhibitImportResultSchema,
        timeoutMs: IMPORT_TIMEOUT_MS,
    });
}