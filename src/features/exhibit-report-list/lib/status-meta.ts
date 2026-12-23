import type { ExhibitReportStatus } from "@/entities/exhibit-report/model/types";

export const EXHIBIT_REPORT_STATUS_CLASS: Record<ExhibitReportStatus, string> = {
    PENDING: "bg-gray-100 text-text-tertiary",
    REGISTERED: "bg-green-50 text-green-600",
};
