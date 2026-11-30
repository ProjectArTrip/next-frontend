"use client";

import { useQuery } from "@tanstack/react-query";
import { getCurationDetail } from "@/entities/curation/api/get-curation-detail";

export function useCurationDetail(curationId: number) {
    return useQuery({
        queryKey: ["curation", curationId],
        queryFn: () => getCurationDetail(curationId),
        staleTime: 30 * 1000,
    });
}