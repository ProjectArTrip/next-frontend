"use client";

import { usePathname, useRouter, useSearchParams } from "next/navigation";
import type { Route } from "next";
import { useMemo } from "react";
import { z } from "zod";
import type { ReviewSortField, ReviewStatus } from "@/entities/review/model/types";
import type { SortDirection } from "@/shared/api/types";
import { REVIEW_PAGE_SIZE_OPTIONS, type ReviewPageSize } from "@/features/review-list/lib/page-size-options";

const PAGE_PARAM = "page";
const SIZE_PARAM = "size";
const SORT_PARAM = "sort";
const DIRECTION_PARAM = "direction";
const KEYWORD_PARAM = "keyword";
const STATUS_PARAM = "status";
const START_DATE_PARAM = "startDate";
const END_DATE_PARAM = "endDate";

const StatusSchema = z.enum(["PENDING", "APPROVED", "REJECTED"]);
const SortFieldSchema = z.enum(["createdAt", "visitDate"]);
const SortDirectionSchema = z.enum(["ASC", "DESC"]);
const DateSchema = z.string().regex(/^\d{4}-\d{2}-\d{2}$/);

const PageSizeSchema = z.coerce.number().refine(
    (n): n is ReviewPageSize => (REVIEW_PAGE_SIZE_OPTIONS as readonly number[]).includes(n),
);

const DEFAULT_PAGE = 1;
const DEFAULT_SIZE: ReviewPageSize = 10;
const DEFAULT_SORT: ReviewSortField = "createdAt";
const DEFAULT_DIRECTION: SortDirection = "DESC";

const parseSingle = <T extends string>(schema: z.ZodSchema<T>, raw: string | null): T | undefined => {
    if (raw === null) return undefined;
    return schema.safeParse(raw).data;
};

export interface ReviewListFilters {
    keyword?: string;
    status?: ReviewStatus;
    stampIssued?: boolean;
    userId?: number;
    startDate?: string;
    endDate?: string;
}

export interface ReviewListQuery extends ReviewListFilters {
    page: number;
    size: ReviewPageSize;
    sort: ReviewSortField;
    direction: SortDirection;
}

export function useReviewListQuery() {
    const router = useRouter();
    const pathname = usePathname();
    const searchParams = useSearchParams();

    const filters = useMemo<ReviewListFilters>(() => {
        return {
            keyword: searchParams.get(KEYWORD_PARAM) ?? undefined,
            status: parseSingle(StatusSchema, searchParams.get(STATUS_PARAM)),
            startDate: parseSingle(DateSchema, searchParams.get(START_DATE_PARAM)),
            endDate: parseSingle(DateSchema, searchParams.get(END_DATE_PARAM)),
        };
    }, [searchParams]);

    const query: ReviewListQuery = {
        page: Number(searchParams.get(PAGE_PARAM)) || DEFAULT_PAGE,
        size: PageSizeSchema.safeParse(searchParams.get(SIZE_PARAM)).data ?? DEFAULT_SIZE,
        sort: SortFieldSchema.safeParse(searchParams.get(SORT_PARAM)).data ?? DEFAULT_SORT,
        direction: SortDirectionSchema.safeParse(searchParams.get(DIRECTION_PARAM)).data ?? DEFAULT_DIRECTION,
        ...filters,
    };

    const push = (next: ReviewListQuery) => {
        const params = new URLSearchParams();
        if (next.page !== DEFAULT_PAGE) params.set(PAGE_PARAM, String(next.page));
        if (next.size !== DEFAULT_SIZE) params.set(SIZE_PARAM, String(next.size));
        if (next.sort !== DEFAULT_SORT) params.set(SORT_PARAM, next.sort);
        if (next.direction !== DEFAULT_DIRECTION) params.set(DIRECTION_PARAM, next.direction);
        if (next.keyword) params.set(KEYWORD_PARAM, next.keyword);
        if (next.status) params.set(STATUS_PARAM, next.status);
        if (next.startDate) params.set(START_DATE_PARAM, next.startDate);
        if (next.endDate) params.set(END_DATE_PARAM, next.endDate);

        const qs = params.toString();
        router.push((qs ? `${pathname}?${qs}` : pathname) as Route);
    };

    const setPage = (page: number) => push({ ...query, page });
    const setSort = (sort: ReviewSortField, direction: SortDirection) =>
        push({ ...query, sort, direction, page: DEFAULT_PAGE });
    const setPageSize = (size: ReviewPageSize) => push({ ...query, size, page: DEFAULT_PAGE });
    const applyFilters = (nextFilters: ReviewListFilters) =>
        push({ ...query, ...nextFilters, page: DEFAULT_PAGE });
    const resetFilters = () =>
        push({ page: DEFAULT_PAGE, size: query.size, sort: query.sort, direction: query.direction });

    return { query, filters, setPage, setSort, setPageSize, applyFilters, resetFilters };
}

export const hasActiveFilters = (filters: ReviewListFilters): boolean =>
    Boolean(
        filters.keyword ||
        filters.status ||
        filters.startDate ||
        filters.endDate,
    );