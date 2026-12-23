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

// 배너 목록은 전시 번호만 주므로 제목은 전시 상세에서 읽는다
export function useSelectedExhibit(exhibitId: number | null) {
    return useQuery({
        ...exhibitDetailQueryOptions(exhibitId ?? 0),
        enabled: exhibitId !== null,
    });
}
