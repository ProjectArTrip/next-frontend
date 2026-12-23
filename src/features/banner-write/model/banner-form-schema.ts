import { z } from "zod";

export const BANNER_TITLE_MAX_LENGTH = 100;
export const BANNER_IMAGE_TYPES = ["image/jpeg", "image/png", "image/webp"];

export const bannerFormSchema = z.object({
    title: z.string().trim().min(1).max(BANNER_TITLE_MAX_LENGTH),
    image: z.file().nullable().pipe(z.file().mime(BANNER_IMAGE_TYPES)),
    exhibitId: z.int().nullable().pipe(z.int()),
    displayOrder: z.int32().min(0),
    active: z.boolean(),
    period: z.object({ startDate: z.iso.date(), endDate: z.iso.date() }),
});

export type BannerFormInput = z.input<typeof bannerFormSchema>;
export type BannerFormOutput = z.output<typeof bannerFormSchema>;