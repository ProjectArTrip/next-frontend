import { z } from "zod";
import { pageSchema, type Page } from "@/shared/api/types";

export interface CurationListItem {
    curationId: number;
    title: string;
    exhibitCount: number;
    createdAt: string;
    visibleFrom: string | null;
    visibleTo: string | null;
    active: boolean;
}

export type CurationListResponse = Page<CurationListItem>;

export type RefreshCycle = "MONTHLY" | "BIWEEKLY";
export type SortType = "NONE" | "POPULAR" | "LATEST" | "ENDING_SOON";

export interface CurationDraft {
    title: string;
    refreshCycle: RefreshCycle;
    visibleFrom: string;
    visibleTo: string;
    active: boolean;
    sortType: SortType;
    exhibitIds: number[];
}

// 백엔드 AdminCurationExhibitResponse 기준
export interface CurationExhibit {
    exhibitId: number;
    title: string;
    posterUrl: string | null;
    status: string;
    startDate: string | null;
    endDate: string | null;
    hallName: string;
}

export interface CurationDetail {
    curationId: number;
    title: string;
    refreshCycle: RefreshCycle;
    visibleFrom: string;
    visibleTo: string;
    active: boolean;
    sortType: SortType;
    exhibits: CurationExhibit[];
}

const curationListItemSchema: z.ZodType<CurationListItem> = z.object({
    curationId: z.number(),
    title: z.string(),
    exhibitCount: z.number(),
    createdAt: z.string(),
    visibleFrom: z.string().nullable(),
    visibleTo: z.string().nullable(),
    active: z.boolean(),
});

export const curationListSchema = pageSchema(curationListItemSchema);

export const curationDetailSchema: z.ZodType<CurationDetail> = z.object({
    curationId: z.number(),
    title: z.string(),
    refreshCycle: z.enum(["MONTHLY", "BIWEEKLY"]),
    visibleFrom: z.string(),
    visibleTo: z.string(),
    active: z.boolean(),
    sortType: z.enum(["NONE", "POPULAR", "LATEST", "ENDING_SOON"]),
    exhibits: z.array(
        z.object({
            exhibitId: z.number(),
            // 백엔드는 제목 없는 전시를 null로 보낸다. 선택 목록 표시용이라 빈 문자열로 맞춘다
            title: z.string().nullable().transform((value) => value ?? ""),
            posterUrl: z.string().nullable(),
            status: z.string(),
            startDate: z.string().nullable(),
            endDate: z.string().nullable(),
            hallName: z.string(),
        }),
    ),
});
