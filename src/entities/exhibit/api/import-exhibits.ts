import { apiClient } from "@/shared/api/client";
import { EXHIBIT_ENDPOINTS } from "@/entities/exhibit/api/endpoints";
import { exhibitImportResultSchema, type ExhibitDraft, type ExhibitImportResult } from "@/entities/exhibit/model/types";

// 수백 건을 한 번에 저장하므로 래퍼 기본값(10초)보다 길게 기다린다
const IMPORT_TIMEOUT_MS = 60_000;

export interface ImportExhibitsOptions {
    /** true 면 오류가 있는 행만 빼고 등록한다. 기본은 한 행이라도 잘못되면 전체를 거절한다 */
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