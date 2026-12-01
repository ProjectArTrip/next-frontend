"use client";

import { useQuery } from "@tanstack/react-query";
import { getCurations, type GetCurationsParams } from "@/entities/curation/api/get-curations";

export function useCurations(params: GetCurationsParams = {}) {
    return useQuery({
        queryKey: ["curations", params],
        queryFn: () => getCurations(params),
        placeholderData: (prev) => prev,
    });
}