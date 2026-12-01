"use client";

import { useQuery } from "@tanstack/react-query";
import { getNotices, type GetNoticesParams } from "@/entities/notice/api/get-notices";

export function useNotices(params: GetNoticesParams = {}) {
    return useQuery({
        queryKey: ["notices", params],
        queryFn: () => getNotices(params),
        placeholderData: (prev) => prev,
    });
}