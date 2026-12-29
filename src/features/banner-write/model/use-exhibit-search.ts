"use client";

import { useQuery } from "@tanstack/react-query";
import { exhibitDetailQueryOptions } from "@/entities/exhibit/api/exhibit-detail-query";
import { getExhibits } from "@/entities/exhibit/api/get-exhibits";

export function useExhibitSearch(keyword: string) {
    return useQuery({
        queryKey: ["exhibit-picker", { keyword }],
        queryFn: ({ signal }) => getExhibits({ keyword }, signal),
        enabled: keyword !== "",
    });
}

export function useSelectedExhibit(exhibitId: number | null) {
    return useQuery({
        ...exhibitDetailQueryOptions(exhibitId ?? 0),
        enabled: exhibitId !== null,
    });
}
