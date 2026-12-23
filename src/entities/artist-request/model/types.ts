import { z } from "zod";

export const ARTIST_REQUEST_STATUSES = ["PENDING", "APPROVED", "REJECTED"] as const;

export const artistRequestSchema = z.object({
    id: z.number(),
    status: z.enum(ARTIST_REQUEST_STATUSES),
    introduction: z.string(),
    portfolioUrl: z.string().nullable(),
    rejectionReason: z.string().nullable(),
    submittedAt: z.string(),
    reviewedAt: z.string().nullable(),
});

export const artistRequestListSchema = z.object({
    requests: z.array(artistRequestSchema),
    nextCursor: z.number().nullable(),
    hasNext: z.boolean(),
});

export const artistRequestDetailSchema = z.object({
    application: artistRequestSchema,
    applicant: z.object({ id: z.number(), nickname: z.string() }),
    reviewedBy: z.number().nullable(),
});

export type ArtistRequestStatus = (typeof ARTIST_REQUEST_STATUSES)[number];
export type ArtistRequest = z.infer<typeof artistRequestSchema>;
export type ArtistRequestList = z.infer<typeof artistRequestListSchema>;
export type ArtistRequestDetail = z.infer<typeof artistRequestDetailSchema>;