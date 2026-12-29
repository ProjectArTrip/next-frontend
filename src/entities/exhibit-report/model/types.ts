import { z } from "zod";
import { pageSchema, type Page } from "@/shared/api/types";

export type ExhibitReportStatus = "PENDING" | "REGISTERED";

export interface ExhibitReportListItem {
    exhibitReportId: number;
    title: string;
    country: string;
    status: ExhibitReportStatus;
    reporterName: string;
    exhibitId: number | null;
    createdAt: string;
}

export type ExhibitReportListResponse = Page<ExhibitReportListItem>;

const exhibitReportListItemSchema: z.ZodType<ExhibitReportListItem> = z.object({
    exhibitReportId: z.number(),
    title: z.string(),
    country: z.string(),
    status: z.enum(["PENDING", "REGISTERED"]),
    reporterName: z.string(),
    exhibitId: z.number().nullable(),
    createdAt: z.string(),
});

export const exhibitReportListSchema = pageSchema(exhibitReportListItemSchema);
