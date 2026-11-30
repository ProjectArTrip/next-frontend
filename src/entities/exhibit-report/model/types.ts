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

// shortcut: 백엔드에 전시 제안 관리자 API가 아직 없어 기존 프론트 타입을 그대로 옮겼다. 백엔드 라우트가 생기면 응답과 대조한다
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
