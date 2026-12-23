import { z } from "zod";
import { pageSchema, type Page } from "@/shared/api/types";

export const BANNER_STATUSES = ["UPCOMING", "ONGOING", "FINISHED"] as const;
export const BANNER_TYPES = ["GENERAL", "ARTIST_REGISTER", "EXHIBIT_REPORT"] as const;

export type BannerStatus = (typeof BANNER_STATUSES)[number];
export type BannerType = (typeof BANNER_TYPES)[number];

export interface BannerListItem {
    bannerId: number;
    title: string;
    imageUrl: string | null;
    exhibitId: number | null;
    displayOrder: number;
    active: boolean;
    bannerType: BannerType;
    visibleFrom: string | null;
    visibleTo: string | null;
    status: BannerStatus;
}

export type BannerListResponse = Page<BannerListItem>;

export interface BannerDraft {
    title: string;
    image: File;
    exhibitId: number;
    displayOrder: number;
    active: boolean;
    visibleFrom: string;
    visibleTo: string;
}

export interface CreateBannerResponse {
    bannerId: number;
}

const bannerListItemSchema: z.ZodType<BannerListItem> = z.object({
    bannerId: z.number(),
    title: z.string(),
    imageUrl: z.string().nullable(),
    exhibitId: z.number().nullable(),
    displayOrder: z.number(),
    active: z.boolean(),
    bannerType: z.enum(BANNER_TYPES),
    visibleFrom: z.string().nullable(),
    visibleTo: z.string().nullable(),
    status: z.enum(BANNER_STATUSES),
});

export const bannerListSchema = pageSchema(bannerListItemSchema);

export const createBannerResponseSchema: z.ZodType<CreateBannerResponse> = z.object({
    bannerId: z.number(),
});