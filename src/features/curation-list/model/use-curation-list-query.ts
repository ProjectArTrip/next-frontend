"use client";

import { usePathname, useRouter, useSearchParams } from "next/navigation";
import type { Route } from "next";
import { useMemo } from "react";
import { z } from "zod";

const PAGE_PARAM = "page";
const SIZE_PARAM = "size";
const KEYWORD_PARAM = "keyword";
const ACTIVE_PARAM = "active";
const START_DATE_PARAM = "startDate";
const END_DATE_PARAM = "endDate";

const ActiveSchema = z.enum(["true", "false"]);
const DateSchema = z.string().regex(/^\d{4}-\d{2}-\d{2}$/);

const DEFAULT_PAGE = 1;
const DEFAULT_SIZE = 10;

const parseDate = (raw: string | null): string | undefined => {
    if (raw === null) return undefined;
    return DateSchema.safeParse(raw).data;
};

export interface CurationListFilters {
    keyword?: string;
    active?: boolean;
    startDate?: string;
    endDate?: string;
}

export interface CurationListQuery extends CurationListFilters {
    page: number;
    size: number;
}

export function useCurationListQuery() {
    const router = useRouter();
    const pathname = usePathname();
    const searchParams = useSearchParams();

    const filters = useMemo<CurationListFilters>(() => {
        const activeRaw = ActiveSchema.safeParse(searchParams.get(ACTIVE_PARAM)).data;
        return {
            keyword: searchParams.get(KEYWORD_PARAM) ?? undefined,
            active: activeRaw === undefined ? undefined : activeRaw === "true",
            startDate: parseDate(searchParams.get(START_DATE_PARAM)),
            endDate: parseDate(searchParams.get(END_DATE_PARAM)),
        };
    }, [searchParams]);

    const query: CurationListQuery = {
        page: Number(searchParams.get(PAGE_PARAM)) || DEFAULT_PAGE,
        size: Number(searchParams.get(SIZE_PARAM)) || DEFAULT_SIZE,
        ...filters,
    };

    const push = (next: CurationListQuery) => {
        const params = new URLSearchParams();
        if (next.page !== DEFAULT_PAGE) params.set(PAGE_PARAM, String(next.page));
        if (next.size !== DEFAULT_SIZE) params.set(SIZE_PARAM, String(next.size));
        if (next.keyword) params.set(KEYWORD_PARAM, next.keyword);
        if (next.active !== undefined) params.set(ACTIVE_PARAM, String(next.active));
        if (next.startDate) params.set(START_DATE_PARAM, next.startDate);
        if (next.endDate) params.set(END_DATE_PARAM, next.endDate);
        const qs = params.toString();
        router.push((qs ? `${pathname}?${qs}` : pathname) as Route);
    };

    const setPage = (page: number) => push({ ...query, page });
    const setPageSize = (size: number) => push({ ...query, size, page: DEFAULT_PAGE });
    const applyFilters = (nextFilters: CurationListFilters) => push({ ...query, ...nextFilters, page: DEFAULT_PAGE });
    const resetFilters = () => push({ page: DEFAULT_PAGE, size: query.size });

    return { query, filters, setPage, setPageSize, applyFilters, resetFilters };
}

export const hasActiveFilters = (filters: CurationListFilters): boolean =>
    Boolean(filters.keyword || filters.active !== undefined || filters.startDate || filters.endDate);