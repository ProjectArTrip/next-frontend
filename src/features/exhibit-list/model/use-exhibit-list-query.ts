
"use client"

import { usePathname, useRouter, useSearchParams } from "next/navigation"
import type { Route } from "next";
import type { ExhibitSortField, ExhibitStatus } from "@/entities/exhibit/model/types";
import type { SortDirection } from "@/shared/api/types";
import { z } from "zod";
import { PAGE_SIZE_OPTIONS, PageSize } from "@/features/exhibit-list/lib/page-size-options";
import { useMemo } from "react";

const PAGE_PARAM = "page";
const SORT_PARAM = "sort";
const SIZE_PARAM = "size";
const DIRECTION_PARAM = "direction";
const STATUS_PARAM = "status";
const COUNTRY_PARAM = "country";
const REGION_PARAM = "region";
const GENRE_PARAM = "genre";
const START_DATE_PARAM = "startDate";
const END_DATE_PARAM = "endDate";
const KEYWORD_PARAM = "keyword";

const StatusSchema = z.enum(["UPCOMING", "ONGOING", "ENDING_SOON", "FINISHED"]);
const SortFieldSchema = z.enum(["createdAt", "startDate", "endDate", "title"]);
const SortDirectionSchema = z.enum(["ASC", "DESC"]);
const DateSchema = z.string().regex(/^\d{4}-\d{2}-\d{2}$/);

const DEFAULT_SIZE: PageSize = 30;
const DEFAULT_PAGE = 1;
const DEFAULT_SORT: ExhibitSortField = "createdAt";
const DEFAULT_DIRECTION: SortDirection = "DESC";

const PageSizeSchema = z.coerce.number().refine(
    (n): n is PageSize => (PAGE_SIZE_OPTIONS as readonly number[]).includes(n),
);

const parseSingle = <T extends string>(
    scheme: z.ZodSchema<T>,
    raw: string | null,
): T | undefined => {
    if (raw === null) return undefined;
    return scheme.safeParse(raw).data;
};

const parseStatusArray = (raws: string[]): ExhibitStatus[] =>
    raws
        .map((r) => StatusSchema.safeParse(r).data)
        .filter((v): v is ExhibitStatus => v !== undefined);

const parseNonEmptyArray = (raws: string[]): string[] => raws.filter((r) => r.length > 0);

export interface ExhibitListFilters {
    keyword?: string;
    status: ExhibitStatus[];
    country?: string;
    region?: string;
    genre: string[];
    startDate?: string;
    endDate?: string;
}

export interface ExhibitListQuery extends ExhibitListFilters {
    page: number;
    sort: ExhibitSortField;
    direction: SortDirection;
    size: PageSize;
}

export function useExhibitListQuery() {
    const router = useRouter();
    const pathname = usePathname();
    const searchParams = useSearchParams();

    const filters = useMemo<ExhibitListFilters>(() => ({
        keyword: searchParams.get(KEYWORD_PARAM) ?? undefined,
        status: parseStatusArray(searchParams.getAll(STATUS_PARAM)),
        country: searchParams.get(COUNTRY_PARAM) ?? undefined,
        region: searchParams.get(REGION_PARAM) ?? undefined,
        genre: parseNonEmptyArray(searchParams.getAll(GENRE_PARAM)),
        startDate: parseSingle(DateSchema, searchParams.get(START_DATE_PARAM)),
        endDate: parseSingle(DateSchema, searchParams.get(END_DATE_PARAM)),
    }), [searchParams]);

    const query: ExhibitListQuery = {
        page: Number(searchParams.get(PAGE_PARAM)) || DEFAULT_PAGE,
        size: PageSizeSchema.safeParse(searchParams.get(SIZE_PARAM)).data ?? DEFAULT_SIZE,
        sort: SortFieldSchema.safeParse(searchParams.get(SORT_PARAM)).data ?? DEFAULT_SORT,
        direction: SortDirectionSchema.safeParse(searchParams.get(DIRECTION_PARAM)).data ?? DEFAULT_DIRECTION,
        ...filters,
    };

    const push = (next: ExhibitListQuery) => {
        const params = new URLSearchParams();
        if (next.page !== DEFAULT_PAGE) params.set(PAGE_PARAM, String(next.page));
        if (next.sort !== DEFAULT_SORT) params.set(SORT_PARAM, next.sort);
        if (next.direction !== DEFAULT_DIRECTION) params.set(DIRECTION_PARAM, next.direction);
        next.status?.forEach((v) => params.append(STATUS_PARAM, v));
        if (next.country) params.set(COUNTRY_PARAM, next.country);
        if (next.region) params.set(REGION_PARAM, next.region);
        next.genre?.forEach((v) => params.append(GENRE_PARAM, v));
        if (next.keyword) params.set(KEYWORD_PARAM, next.keyword);
        if (next.startDate) params.set(START_DATE_PARAM, next.startDate);
        if (next.endDate) params.set(END_DATE_PARAM, next.endDate);
        if (next.size !== DEFAULT_SIZE) params.set(SIZE_PARAM, String(next.size));

        const queryString = params.toString();
        router.push((queryString ? `${pathname}?${queryString}` : pathname) as Route);
    };

    const setPage = (page: number) => push({ ...query, page });
    const setSort = (sort: ExhibitSortField, direction: SortDirection) => push({ ...query, sort, direction, page: DEFAULT_PAGE });
    const applyFilters = (nextFilters: ExhibitListFilters) => push({ ...query, ...nextFilters, page: DEFAULT_PAGE });
    const resetFilters = () => push({ page: DEFAULT_PAGE, sort: query.sort, direction: query.direction, size: query.size, status: [], genre: [] });
    const setPageSize = (size: PageSize) => push({ ...query, size, page: DEFAULT_PAGE });

    return { query, filters, setPage, setSort, applyFilters, resetFilters, setPageSize };
}

export const hasActiveFilters = (filters: ExhibitListFilters): boolean => {
    return Boolean(
        filters.keyword ||
        filters.status.length > 0 ||
        filters.country ||
        filters.region ||
        filters.genre.length > 0 ||
        filters.startDate ||
        filters.endDate,
    );
};