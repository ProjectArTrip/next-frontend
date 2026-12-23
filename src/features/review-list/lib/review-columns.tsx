
"use client";

import type { ReactNode } from "react";
import type { ColumnDef } from "@tanstack/react-table";
import type { useTranslations } from "next-intl";
import type { ReviewListItem, ReviewStatus } from "@/entities/review/model/types";
import { REVIEW_STATUS_CLASS } from "@/entities/review/lib/review-status-class";

const formatDate = (value: string | null | undefined) => value?.slice(0, 10) ?? "-";

interface ReviewColumnsOptions {
    t: ReturnType<typeof useTranslations<"review">>;
    onView: (id: number) => void;
    renderActions: (review: ReviewListItem) => ReactNode;
}

export function createReviewColumns({ t, onView, renderActions }: ReviewColumnsOptions): ColumnDef<ReviewListItem>[] {
    return [
        {
            accessorKey: "exhibitTitle",
            header: t("list.columns.exhibitTitle"),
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
            header: t("list.columns.content"),
            size: 240,
            meta: { align: "left" },
            cell: ({ getValue }) => <span className="block truncate">{getValue<string>() || "-"}</span>,
        },
        {
            accessorKey: "nickname",
            header: t("list.columns.nickname"),
            size: 120,
            meta: { align: "center" },
            cell: ({ getValue }) => getValue<string>() || "-",
        },
        {
            accessorKey: "stampIssued",
            header: t("list.columns.stampIssued"),
            size: 100,
            meta: { align: "center" },
            cell: ({ getValue }) => (getValue<boolean>() ? t("stamp.issued") : t("stamp.notIssued")),
        },
        {
            accessorKey: "visitDate",
            header: t("list.columns.visitDate"),
            size: 120,
            meta: { align: "center" },
            cell: ({ getValue }) => formatDate(getValue<string>()),
        },
        {
            accessorKey: "createdAt",
            header: t("list.columns.createdAt"),
            size: 120,
            meta: { align: "center" },
            cell: ({ getValue }) => formatDate(getValue<string>()),
        },
        {
            accessorKey: "status",
            header: t("list.columns.status"),
            size: 90,
            meta: { align: "center" },
            cell: ({ getValue }) => {
                const status = getValue<ReviewStatus>();
                return (
                    <span className={`inline-flex rounded-full px-3 py-1 text-body-02-bold ${REVIEW_STATUS_CLASS[status]}`}>
                        {t(`status.${status}`)}
                    </span>
                );
            },
        },
        {
            id: "action",
            header: t("list.columns.actions"),
            size: 170,
            meta: { align: "center" },
            cell: ({ row }) => renderActions(row.original),
        },
    ];
}