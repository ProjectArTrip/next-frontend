import { apiClient } from "@/shared/api/client";
import { ARTIST_REQUEST_ENDPOINTS } from "@/entities/artist-request/api/endpoints";

export async function rejectArtistRequest(requestId: number, reason: string): Promise<void> {
    await apiClient.post(ARTIST_REQUEST_ENDPOINTS.reject(requestId), { body: { reason } });
}
