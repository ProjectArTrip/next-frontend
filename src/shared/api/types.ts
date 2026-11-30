import { z } from "zod";

export interface Page<T> {
    items: T[];
    page: number;
    size: number;
    totalPages: number;
    totalElements: number;
    first: boolean;
    last: boolean;
}

export type SortDirection = "ASC" | "DESC";

export interface SortQuery<TField extends string> {
    sort: TField;
    direction: SortDirection;
}

// 백엔드 페이지 응답(items, page, size, totalPages, totalElements, first, last)을 항목 스키마로 감싼다
export const pageSchema = <T>(item: z.ZodType<T>): z.ZodType<Page<T>> =>
    z.object({
        items: z.array(item),
        page: z.number(),
        size: z.number(),
        totalPages: z.number(),
        totalElements: z.number(),
        first: z.boolean(),
        last: z.boolean(),
    });
