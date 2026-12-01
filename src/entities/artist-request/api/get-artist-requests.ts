import { apiClient } from "@/shared/api/client";
import { ARTIST_REQUEST_ENDPOINTS } from "@/entities/artist-request/api/endpoints";
import {
    artistRequestListSchema,
    type ArtistRequestList,
    type ArtistRequestStatus,
} from "@/entities/artist-request/model/types";

export interface GetArtistRequestsParams {
    status?: ArtistRequestStatus;
    cursor?: number;
}

export function getArtistRequests(params: GetArtistRequestsParams = {}): Promise<ArtistRequestList> {
    return apiClient.get(ARTIST_REQUEST_ENDPOINTS.list, {
        query: { status: params.status, cursor: params.cursor },
        schema: artistRequestListSchema,
    });
}
