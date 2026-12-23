"use client";

import { useQuery } from "@tanstack/react-query";
import { getExhibits, type GetExhibitsParams } from "@/entities/exhibit/api/get-exhibits";

export function useExhibits(params: GetExhibitsParams = {}) {
    return useQuery({
        queryKey: ["exhibits", params],
        queryFn: ({ signal }) => getExhibits(params, signal),
        placeholderData: (previous) => previous,
    });
}