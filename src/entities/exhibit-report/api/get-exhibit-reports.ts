import { apiClient } from "@/shared/api/client";
import { EXHIBIT_REPORT_ENDPOINTS } from "@/entities/exhibit-report/api/endpoints";
import { exhibitReportListSchema, type ExhibitReportListResponse } from "@/entities/exhibit-report/model/types";

export interface GetExhibitReportsParams {
    page?: number;
    size?: number;
}

const DEFAULT_PAGE_SIZE = 10;

export function getExhibitReports(params: GetExhibitReportsParams = {}): Promise<ExhibitReportListResponse> {
    return apiClient.get(EXHIBIT_REPORT_ENDPOINTS.list, {
        query: {
            page: (params.page ?? 1) - 1,
            size: params.size ?? DEFAULT_PAGE_SIZE,
        },
        schema: exhibitReportListSchema,
    });
}
