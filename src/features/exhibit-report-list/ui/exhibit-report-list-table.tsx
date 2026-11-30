"use client";

import Link from "next/link";
import type { ExhibitReportListItem } from "@/entities/exhibit-report/model/types";
import { EXHIBIT_REPORT_STATUS_META } from "@/features/exhibit-report-list/lib/status-meta";
import { Button } from "@/shared/ui/button";

interface ExhibitReportListTableProps {
    reports: ExhibitReportListItem[];
}

const formatDate = (v: string) => v?.slice(0, 10) ?? "-";

export function ExhibitReportListTable({ reports }: ExhibitReportListTableProps) {
    return (
        <table className="w-full border-collapse">
            <thead>
                <tr className="border-b border-gray-100 text-body-02-regular text-text-secondary">
                    <th className="px-4 py-3 text-left font-medium">제목</th>
                    <th className="w-28 px-4 py-3 text-center font-medium">국가</th>
                    <th className="w-32 px-4 py-3 text-center font-medium">신청자</th>
                    <th className="w-32 px-4 py-3 text-center font-medium">신청일</th>
                    <th className="w-32 px-4 py-3 text-center font-medium">상태</th>
                    <th className="w-28 px-4 py-3 text-center font-medium">관리</th>
                </tr>
            </thead>
            <tbody>
                {reports.map((r) => {
                    const meta = EXHIBIT_REPORT_STATUS_META[r.status];
                    return (
                        <tr key={r.exhibitReportId} className="border-b border-gray-50 text-body-01-regular text-text-primary">
                            <td className="truncate px-4 py-4">{r.title}</td>
                            <td className="px-4 py-4 text-center">{r.country || "-"}</td>
                            <td className="px-4 py-4 text-center">{r.reporterName || "-"}</td>
                            <td className="px-4 py-4 text-center">{formatDate(r.createdAt)}</td>
                            <td className="px-4 py-4 text-center">
                                <span className={`inline-flex rounded-full px-3 py-1 text-body-02-bold ${meta.className}`}>
                                    {meta.label}
                                </span>
                            </td>
                            <td className="px-4 py-4 text-center">
                                {r.status === "PENDING" ? (
                                    <Button asChild size="sm" variant="outline">
                                        <Link href={`/admin/exhibits/create?reportId=${r.exhibitReportId}`}>등록</Link>
                                    </Button>
                                ) : (
                                    <span className="text-body-03-regular text-text-tertiary">-</span>
                                )}
                            </td>
                        </tr>
                    );
                })}
            </tbody>
        </table>
    );
}