"use client";

import { skipToken, useQuery } from "@tanstack/react-query";
import { previewExhibitImport } from "@/entities/exhibit/api/preview-exhibit-import";

export function useExhibitImportPreview(file: File | null) {
    return useQuery({
        queryKey: ["exhibit-import-preview", file?.name, file?.size, file?.lastModified],
        queryFn: file ? ({ signal }) => previewExhibitImport(file, signal) : skipToken,
        staleTime: Infinity,
        retry: false,
    });
}