import { apiClient } from "@/shared/api/client";
import { ARTIST_REQUEST_ENDPOINTS } from "@/entities/artist-request/api/endpoints";
import { artistRequestDetailSchema, type ArtistRequestDetail } from "@/entities/artist-request/model/types";

export function getArtistRequestDetail(requestId: number, signal?: AbortSignal): Promise<ArtistRequestDetail> {
    return apiClient.get(ARTIST_REQUEST_ENDPOINTS.detail(requestId), { schema: artistRequestDetailSchema, signal });
}