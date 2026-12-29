"use client";

import { skipToken, useQuery, type QueryClient } from "@tanstack/react-query";
import { previewExhibitImport } from "@/entities/exhibit/api/preview-exhibit-import";
import type {
    ExhibitImportError,
    ExhibitImportPreview,
    ExhibitImportPreviewRow,
} from "@/entities/exhibit/model/types";

const previewQueryKey = (file: File | null) =>
    ["exhibit-import-preview", file?.name, file?.size, file?.lastModified] as const;

export const keepFailedImportRows = (
    queryClient: QueryClient,
    file: File,
    submittedRows: ExhibitImportPreviewRow[],
    errors: ExhibitImportError[],
) => {
    const failedRowNumbers = new Set(errors.map((error) => error.row));
    queryClient.setQueryData<ExhibitImportPreview>(previewQueryKey(file), (data) => {
        if (!data) return data;
        const failedPreview: ExhibitImportPreview = {
            totalCount: failedRowNumbers.size,
            rows: submittedRows
                .filter((row) => failedRowNumbers.has(row.rowNumber))
                .map((row) => ({ ...row, status: "INVALID" })),
            duplicateRows: [],
            errors,
        };
        return failedPreview;
    });
};

export function useExhibitImportPreview(file: File | null) {
    return useQuery({
        queryKey: previewQueryKey(file),
        queryFn: file ? ({ signal }) => previewExhibitImport(file, signal) : skipToken,
        staleTime: Infinity,
        gcTime: 0,
        retry: false,
    });
}