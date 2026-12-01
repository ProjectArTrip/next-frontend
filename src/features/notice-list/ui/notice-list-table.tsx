"use client";

import type { NoticeListItem } from "@/entities/notice/model/types";
import { Button } from "@/shared/ui/button";

interface NoticeListTableProps {
    notices: NoticeListItem[];
    startNo: number;
    onEdit: (notice: NoticeListItem) => void;
}

const formatDate = (v: string) => v?.slice(0, 10) ?? "-";

export function NoticeListTable({ notices, startNo, onEdit }: NoticeListTableProps) {
    return (
        <table className="w-full border-collapse">
            <thead>
                <tr className="border-b border-gray-100 text-body-02-regular text-text-secondary">
                    <th className="w-20 px-4 py-3 text-left font-medium">NO</th>
                    <th className="px-4 py-3 text-left font-medium">제목</th>
                    <th className="w-40 px-4 py-3 text-left font-medium">등록일</th>
                    <th className="w-36 px-4 py-3 text-center font-medium">관리</th>
                </tr>
            </thead>
            <tbody>
                {notices.map((notice, idx) => (
                    <tr key={notice.noticeId} className="border-b border-gray-50 text-body-01-regular text-text-primary">
                        <td className="px-4 py-4">{String(startNo + idx).padStart(2, "0")}</td>
                        <td className="truncate px-4 py-4">{notice.title}</td>
                        <td className="px-4 py-4">{formatDate(notice.createdAt)}</td>
                        <td className="px-4 py-4 text-center">
                            <Button size="sm" variant="primary" className="text-white" onClick={() =>
                                onEdit(notice)}>
                                공지 수정
                            </Button>
                        </td>
                    </tr>
                ))}
            </tbody>
        </table>
    );
}