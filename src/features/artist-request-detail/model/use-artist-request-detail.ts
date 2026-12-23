"use client";

import { useQuery } from "@tanstack/react-query";
import { getArtistRequestDetail } from "@/entities/artist-request/api/get-artist-request-detail";

export function useArtistRequestDetail(requestId: number) {
    return useQuery({
        queryKey: ["artist-requests", "detail", requestId],
        queryFn: ({ signal }) => getArtistRequestDetail(requestId, signal),
    });
}