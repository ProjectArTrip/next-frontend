"use client";

import { useEffect } from "react";
import { useInfiniteQuery, type InfiniteData, type QueryClient } from "@tanstack/react-query";
import { previewOpenDataExhibits } from "@/entities/exhibit/api/preview-open-data-exhibits";
import type {
    ExhibitImportError,
    ExhibitImportPreviewRow,
    OpenDataExhibitPreview,
} from "@/entities/exhibit/model/types";

export const OPEN_DATA_PREVIEW_QUERY_KEY = ["exhibit-opendata-preview"] as const;

const mergePages = ({ pages }: InfiniteData<OpenDataExhibitPreview>) => {
    const receivedRows = pages.flatMap((page) => page.rows);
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
        duplicateRows: pages.flatMap((page) => page.duplicateRows),
        duplicateCount: serverDuplicateCount + receivedRows.length - rows.length,
        checkedCount: lastPage?.checkedCount ?? 0,
        sourceTotalCount: lastPage?.sourceTotalCount ?? 0,
    };
};

export const keepFailedRows = (
    queryClient: QueryClient,
    submittedRows: ExhibitImportPreviewRow[],
    errors: ExhibitImportError[],
) => {
    const failedRowNumbers = new Set(errors.map((error) => error.row));
    queryClient.setQueryData<InfiniteData<OpenDataExhibitPreview, number>>(OPEN_DATA_PREVIEW_QUERY_KEY, (data) => {
        const lastPage = data?.pages.at(-1);
        if (!data || !lastPage) return data;
        const failedPage: OpenDataExhibitPreview = {
            ...lastPage,
            totalCount: failedRowNumbers.size,
            rows: submittedRows
                .filter((row) => failedRowNumbers.has(row.rowNumber))
                .map((row) => ({ ...row, status: "INVALID" })),
            duplicateRows: [],
            duplicateCount: 0,
            errors,
        };
        return { pages: [failedPage], pageParams: data.pageParams.slice(-1) };
    });
};

export function useOpenDataPreview(enabled: boolean) {
    const query = useInfiniteQuery({
        queryKey: OPEN_DATA_PREVIEW_QUERY_KEY,
        queryFn: ({ pageParam, signal }) => previewOpenDataExhibits(pageParam, signal),
        initialPageParam: 0,
        getNextPageParam: (lastPage, _pages, lastPageParam) =>
            lastPage.checkedCount < lastPage.sourceTotalCount ? lastPageParam + 1 : undefined,
        select: mergePages,
        staleTime: Infinity,
        gcTime: 0,
        retry: false,
        enabled,
    });
    const { hasNextPage, isFetching, isError, fetchNextPage } = query;

    useEffect(() => {
        if (hasNextPage && !isFetching && !isError) fetchNextPage({ cancelRefetch: false });
    }, [hasNextPage, isFetching, isError, fetchNextPage]);

    return query;
}
