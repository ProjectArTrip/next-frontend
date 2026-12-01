
"use client";

import type { ColumnDef } from "@tanstack/react-table";
import type { ReviewListItem, ReviewStatus } from "@/entities/review/model/types";
import { REVIEW_STATUS_META } from "@/features/review-list/lib/review-status-meta";
import { ReviewActionsCell } from "@/features/review-list/ui/review-actions-cell";

const formatDate = (value: string | null | undefined) => value?.slice(0, 10) ?? "-";

export function createReviewColumns(
    onView: (id: number) => void,
): ColumnDef<ReviewListItem>[] {
    return [
        {
            accessorKey: "exhibitTitle",
            header: "전시명",
            size: 200,
            meta: { align: "left" },
            cell: ({ row }) => (
                <button
                    type="button"
                    onClick={() => onView(row.original.reviewId)}
                    className="w-full truncate text-left hover:text-primary-300 hover:underline"
                >
                    {row.original.exhibitTitle}
                </button>
            ),
        },
        {
            accessorKey: "content",
            header: "리뷰 내용",
            size: 240,
            meta: { align: "left" },
            cell: ({ getValue }) => <span className="block truncate">{getValue<string>() || "-"}</span>,
        },
        {
            accessorKey: "nickname",
            header: "닉네임",
            size: 120,
            meta: { align: "center" },
            cell: ({ getValue }) => getValue<string>() || "-",
        },
        {
            accessorKey: "stampIssued",
            header: "스탬프 발급",
            size: 100,
            meta: { align: "center" },
            cell: ({ getValue }) => (getValue<boolean>() ? "발급" : "미발급"),
        },
        {
            accessorKey: "visitDate",
            header: "방문일",
            size: 120,
            meta: { align: "center" },
            cell: ({ getValue }) => formatDate(getValue<string>()),
        },
        {
            accessorKey: "createdAt",
            header: "작성일",
            size: 120,
            meta: { align: "center" },
            cell: ({ getValue }) => formatDate(getValue<string>()),
        },
        {
            accessorKey: "status",
            header: "상태",
            size: 90,
            meta: { align: "center" },
            cell: ({ getValue }) => {
                const meta = REVIEW_STATUS_META[getValue<ReviewStatus>()];
                return (
                    <span className={`inline-flex rounded-full px-3 py-1 text-body-02-bold ${meta.className}`}>
                        {meta.label}
                    </span>
                );
            },
        },
        {
            id: "action",
            header: "관리",
            size: 170,
            meta: { align: "center" },
            cell: ({ row }) => <ReviewActionsCell review={row.original} />,
        },
    ];
}