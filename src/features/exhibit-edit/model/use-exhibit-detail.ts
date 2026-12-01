"use client";

import { getExhibitDetail } from "@/entities/exhibit/api/get-exhibit-detail";
import { useQuery } from "@tanstack/react-query";

export function useExhibitDetail(exhibitId: number) {
    return useQuery({
        queryKey: ["exhibit", exhibitId],
        queryFn: () => getExhibitDetail(exhibitId),
        staleTime: 30 * 1000,
    });
}