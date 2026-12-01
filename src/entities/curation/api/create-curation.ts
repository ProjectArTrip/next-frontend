import { apiClient } from "@/shared/api/client";
import { CURATION_ENDPOINTS } from "@/entities/curation/api/endpoints";
import type { CurationDraft } from "@/entities/curation/model/types";

export async function createCuration(draft: CurationDraft): Promise<void> {
    await apiClient.post(CURATION_ENDPOINTS.create, { body: draft });
}
