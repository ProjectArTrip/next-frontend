import { pageSchema, type Page } from "@/shared/api/types";
import { z } from "zod";

export const EXHIBIT_STATUSES = ["UPCOMING", "ONGOING", "ENDING_SOON", "FINISHED"] as const;

const exhibitStatusSchema = z.enum(EXHIBIT_STATUSES);
const draftValueSchema = z.string().nullable();

const textOrEmpty = z.string().nullable().transform((value) => value ?? "");

const exhibitListItemSchema: z.ZodType<ExhibitListItem> = z.object({
    exhibitId: z.number(),
    title: textOrEmpty,
    exhibitPeriod: z.string(),
    country: z.string(),
    region: z.string(),
    genres: z.array(z.string()),
    status: exhibitStatusSchema,
    hallName: z.string(),
});

export type ExhibitStatus =
    | "UPCOMING"
    | "ONGOING"
    | "ENDING_SOON"
    | "FINISHED";

export type ExhibitKeywordType = "GENRE" | "STYLE";

export interface ExhibitKeyword {
    keywordId: number;
    name: string;
    type: ExhibitKeywordType;
}

export type ExhibitSortField =
    | "createdAt"
    | "startDate"
    | "endDate"
    | "title";

export interface ExhibitListItem {
    exhibitId: number;
    title: string;
    exhibitPeriod: string;
    country: string;
    region: string;
    genres: string[];
    status: ExhibitStatus;
    hallName: string;
}

export type ExhibitListResponse = Page<ExhibitListItem>;


export const exhibitDraftSchema = z.object({
    rowNumber: z.number(),
    title: draftValueSchema,
    description: draftValueSchema,
    posterUrl: draftValueSchema,
    ticketUrl: draftValueSchema,
    startDate: draftValueSchema,
    endDate: draftValueSchema,
    exhibitHallName: draftValueSchema,
    country: draftValueSchema,
    region: draftValueSchema,
    address: draftValueSchema,
    openingHours: draftValueSchema,
    phone: draftValueSchema,
    latitude: draftValueSchema,
    longitude: draftValueSchema,
    genres: draftValueSchema,
    styles: draftValueSchema,
});

export const IMPORT_ROW_STATUSES = ["VALID", "INVALID", "DUPLICATE"] as const;

export const exhibitImportPreviewRowSchema = z.object({
    ...exhibitDraftSchema.shape,
    status: z.enum(IMPORT_ROW_STATUSES),
});

export const exhibitImportErrorSchema = z.object({
    row: z.number(),
    field: z.string().nullable(),
    message: z.string(),
});

export const exhibitImportPreviewSchema = z.object({
    totalCount: z.number(),
    rows: z.array(exhibitImportPreviewRowSchema),
    duplicateRows: z.array(z.number()),
    errors: z.array(exhibitImportErrorSchema),
});

export const openDataExhibitPreviewSchema = z.object({
    ...exhibitImportPreviewSchema.shape,
    duplicateCount: z.number(),
    checkedCount: z.number(),
    sourceTotalCount: z.number(),
});

export const exhibitImportResultSchema = z.object({
    createdCount: z.number(),
    exhibitIds: z.array(z.number()),
    skippedCount: z.number(),
    errors: z.array(exhibitImportErrorSchema),
});

export const exhibitImportRejectionSchema = z.object({
    detail: z.array(exhibitImportErrorSchema),
});


export interface ExhibitDetail {
    exhibitId: number;
    title: string;
    description: string;
    posterUrl: string;
    ticketUrl: string;
    startDate: string;
    endDate: string;
    status: ExhibitStatus;
    exhibitHallId: number;
    exhibitHallName: string;
    country: string;
    region: string;
    address: string;
    openingHours: string;
    phone: string;
    latitude: number;
    longitude: number;
    isDomestic: boolean;
    genres: string[];
    styles: string[];
}


export const exhibitListSchema = pageSchema(exhibitListItemSchema);

export const exhibitDetailSchema: z.ZodType<ExhibitDetail> = z.object({
    exhibitId: z.number(),
    title: textOrEmpty,
    description: textOrEmpty,
    posterUrl: textOrEmpty,
    ticketUrl: textOrEmpty,
    startDate: textOrEmpty,
    endDate: textOrEmpty,
    status: exhibitStatusSchema,
    exhibitHallId: z.number(),
    exhibitHallName: z.string(),
    country: z.string(),
    region: z.string(),
    address: textOrEmpty,
    openingHours: textOrEmpty,
    phone: textOrEmpty,
    latitude: z.number(),
    longitude: z.number(),
    isDomestic: z.boolean(),
    genres: z.array(z.string()),
    styles: z.array(z.string()),
});


export type ExhibitDraft = z.infer<typeof exhibitDraftSchema>;
export type ExhibitImportPreviewRow = z.infer<typeof exhibitImportPreviewRowSchema>;
export type ImportRowStatus = (typeof IMPORT_ROW_STATUSES)[number];
export type ExhibitImportError = z.infer<typeof exhibitImportErrorSchema>;
export type ExhibitImportPreview = z.infer<typeof exhibitImportPreviewSchema>;
export type OpenDataExhibitPreview = z.infer<typeof openDataExhibitPreviewSchema>;
export type ExhibitImportResult = z.infer<typeof exhibitImportResultSchema>;