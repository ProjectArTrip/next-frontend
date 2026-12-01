import { apiClient } from "@/shared/api/client";
import { KEYWORD_ENDPOINTS } from "@/entities/keyword/api/endpoints";
import { keywordListSchema, type Keyword } from "@/entities/keyword/model/types";

export async function getKeywords(signal?: AbortSignal): Promise<Keyword[]> {
    const { keywords } = await apiClient.get(KEYWORD_ENDPOINTS.list, { schema: keywordListSchema, signal });
    return keywords;
}
