import type { ExhibitReportStatus } from "@/entities/exhibit-report/model/types";

interface StatusMeta {
    label: string;
    className: string;
}

export const EXHIBIT_REPORT_STATUS_META: Record<ExhibitReportStatus, StatusMeta> = {
    PENDING: { label: "대기", className: "bg-gray-100 text-text-tertiary" },
    REGISTERED: { label: "등록 완료", className: "bg-green-50 text-green-600" },
};