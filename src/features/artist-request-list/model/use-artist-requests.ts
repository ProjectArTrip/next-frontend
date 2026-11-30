"use client";

import { useInfiniteQuery } from "@tanstack/react-query";
import { getArtistRequests } from "@/entities/artist-request/api/get-artist-requests";
import type { ArtistRequestStatus } from "@/entities/artist-request/model/types";

export function useArtistRequests(status?: ArtistRequestStatus) {
    return useInfiniteQuery({
        queryKey: ["artist-requests", status],
        queryFn: ({ pageParam }) => getArtistRequests({ status, cursor: pageParam }),
        initialPageParam: undefined as number | undefined,
        getNextPageParam: (lastPage) => (lastPage.hasNext ? lastPage.nextCursor : null),
    });
}