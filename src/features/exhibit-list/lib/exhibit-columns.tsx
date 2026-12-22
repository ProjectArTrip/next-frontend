"use client";

import type { ReactNode } from "react";
import type { ColumnDef, RowData } from "@tanstack/react-table";
import type { useTranslations } from "next-intl";
import type { ExhibitListItem, ExhibitStatus, ExhibitSortField } from "@/entities/exhibit/model/types";
import { EXHIBIT_STATUS_CLASS } from "@/features/exhibit-list/lib/exhibit-status-meta";

type Align = "left" | "center" | "right";

declare module "@tanstack/react-table" {
    // eslint-disable-next-line @typescript-eslint/no-unused-vars -- 모듈 확장은 원본 ColumnMeta와 같은 타입 인자를 선언해야 한다
    interface ColumnMeta<TData extends RowData, TValue> {
        align?: Align;
        sortField?: ExhibitSortField;
    }
}

interface ExhibitColumnsOptions {
    t: ReturnType<typeof useTranslations<"exhibit.list">>;
    onTitleClick: (id: number) => void;
    renderActions: (exhibit: ExhibitListItem) => ReactNode;
}

export function createExhibitColumns({ t, onTitleClick, renderActions }: ExhibitColumnsOptions): ColumnDef<ExhibitListItem>[] {
    return [
        {
            id: "select",
            size: 48,
            meta: { align: "center" },
            header: ({ table }) => (
                <input
                    type="checkbox"
                    className="h-4 w-4 cursor-pointer accent-text-primary"
                    checked={table.getIsAllPageRowsSelected()}
                    ref={(el) => {
                        if (el) el.indeterminate = table.getIsSomePageRowsSelected() && !table.getIsAllPageRowsSelected();
                    }}
                    onChange={table.getToggleAllPageRowsSelectedHandler()}
                />
            ),
            cell: ({ row }) => (
                <input
                    type="checkbox"
                    className="h-4 w-4 cursor-pointer accent-text-primary"
                    checked={row.getIsSelected()}
                    disabled={!row.getCanSelect()}
                    onChange={row.getToggleSelectedHandler()}
                />
            ),
        },
        {
            accessorKey: "title",
            header: t("columns.title"),
            size: 280,
            meta: { align: "left", sortField: "title" },
            cell: ({ row }) => (
                <button
                    type="button"
                    onClick={() => onTitleClick(row.original.exhibitId)}
                    className="w-full truncate text-left hover:text-primary-300 hover:underline"
                >
                    {row.original.title}
                </button>
            ),
        },
        {
            accessorKey: "exhibitPeriod",
            header: t("columns.period"),
            size: 180,
            meta: { sortField: "startDate" },
        },
        {
            id: "region",
            header: t("columns.region"),
            size: 110,
            accessorFn: (row) =>
                [row.country, row.region].filter(Boolean).join(" / ") || "-",
        },
        {
            accessorKey: "genres",
            header: t("columns.genres"),
            size: 160,
            cell: ({ getValue }) => {
                const genres = getValue<string[]>();
                return genres?.length ? genres.join(", ") : "-";
            },
        },
        {
            accessorKey: "hallName",
            header: t("columns.hall"),
            size: 140,
            cell: ({ getValue }) => getValue<string>() || "-",
        },
        {
            accessorKey: "status",
            header: t("columns.status"),
            size: 110,
            cell: ({ getValue }) => {
                const status = getValue<ExhibitStatus>();
                return (
                    <span className={`inline-flex rounded-full px-3 py-1 text-body-02-bold ${EXHIBIT_STATUS_CLASS[status]}`}>
                        {t(`status.${status}`)}
                    </span>
                );
            },
        },
        {
            id: "action",
            header: t("columns.actions"),
            size: 150,
            cell: ({ row }) => renderActions(row.original),
        },
    ];
}