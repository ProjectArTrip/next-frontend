import { apiClient } from "@/shared/api/client";
import { CURATION_ENDPOINTS } from "@/entities/curation/api/endpoints";
import type { CurationDraft } from "@/entities/curation/model/types";

export async function updateCuration(curationId: number, draft: CurationDraft): Promise<void> {
    await apiClient.patch(CURATION_ENDPOINTS.update(curationId), { body: draft });
}
