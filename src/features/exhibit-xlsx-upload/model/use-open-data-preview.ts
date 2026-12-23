"use client";

import { useEffect } from "react";
import { useInfiniteQuery, type InfiniteData } from "@tanstack/react-query";
import { previewOpenDataExhibits } from "@/entities/exhibit/api/preview-open-data-exhibits";
import type { OpenDataExhibitPreview } from "@/entities/exhibit/model/types";

export const OPEN_DATA_PREVIEW_QUERY_KEY = ["exhibit-opendata-preview"] as const;

const mergePages = ({ pages }: InfiniteData<OpenDataExhibitPreview>) => {
    const receivedRows = pages.flatMap((page) => page.rows);
    // 서버는 묶음 안의 중복만 거른다. 서로 다른 묶음에 같은 전시가 있으면 여기서 한 건만 남긴다
    const seenKeys = new Set<string>();
    const rows = receivedRows.filter((row) => {
        if (row.status !== "VALID") return true;
        const key = JSON.stringify([row.exhibitHallName, row.title, row.startDate]);
        if (seenKeys.has(key)) return false;
        seenKeys.add(key);
        return true;
    });
    const serverDuplicateCount = pages.reduce((sum, page) => sum + page.duplicateCount, 0);
    const lastPage = pages.at(-1);

    return {
        rows,
        errors: pages.flatMap((page) => page.errors),
        duplicateCount: serverDuplicateCount + receivedRows.length - rows.length,
        checkedCount: lastPage?.checkedCount ?? 0,
        sourceTotalCount: lastPage?.sourceTotalCount ?? 0,
    };
};

/** 상세 조회가 느려 한 번에 받을 수 없으므로 마지막 묶음까지 이어서 불러온다 */
export function useOpenDataPreview() {
    const query = useInfiniteQuery({
        queryKey: OPEN_DATA_PREVIEW_QUERY_KEY,
        queryFn: ({ pageParam, signal }) => previewOpenDataExhibits(pageParam, signal),
        initialPageParam: 0,
        getNextPageParam: (lastPage, _pages, lastPageParam) =>
            lastPage.checkedCount < lastPage.sourceTotalCount ? lastPageParam + 1 : undefined,
        select: mergePages,
        staleTime: Infinity,
        retry: false,
    });
    const { hasNextPage, isFetching, isError, fetchNextPage } = query;

    useEffect(() => {
        if (hasNextPage && !isFetching && !isError) fetchNextPage({ cancelRefetch: false });
    }, [hasNextPage, isFetching, isError, fetchNextPage]);

    return query;
}
