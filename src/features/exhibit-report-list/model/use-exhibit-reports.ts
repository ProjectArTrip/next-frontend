"use client";

import { useQuery } from "@tanstack/react-query";
import { getExhibitReports, type GetExhibitReportsParams } from "@/entities/exhibit-report/api/get-exhibit-reports";

export function useExhibitReports(params: GetExhibitReportsParams = {}) {
    return useQuery({
        queryKey: ["exhibit-reports", params],
        queryFn: () => getExhibitReports(params),
        placeholderData: (prev) => prev,
    });
}