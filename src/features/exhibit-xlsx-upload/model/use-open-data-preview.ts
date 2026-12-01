import { useQuery } from "@tanstack/react-query";
import { previewOpenDataExhibits } from "@/entities/exhibit/api/preview-open-data-exhibits";

export function useOpenDataPreview(page: number) {
    return useQuery({
        queryKey: ["exhibit-opendata-preview", page],
        queryFn: ({ signal }) => previewOpenDataExhibits(page, signal),
        staleTime: Infinity,
        retry: false,
    });
}