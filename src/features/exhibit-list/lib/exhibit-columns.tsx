"use client";

import type { ColumnDef, RowData } from "@tanstack/react-table";
import type { ExhibitListItem, ExhibitStatus, ExhibitSortField } from "@/entities/exhibit/model/types";
import { EXHIBIT_STATUS_META } from "@/features/exhibit-list/lib/exhibit-status-meta";
import { ExhibitActionsCell } from "@/features/exhibit-list/ui/exhibit-actions-cell";

type Align = "left" | "center" | "right";

declare module "@tanstack/react-table" {
    // eslint-disable-next-line @typescript-eslint/no-unused-vars -- 모듈 확장은 원본 ColumnMeta와 같은 타입 인자를 선언해야 한다
    interface ColumnMeta<TData extends RowData, TValue> {
        align?: Align;
        sortField?: ExhibitSortField;
    }
}

export function createExhibitColumns(
    onTitleClick: (id: number) => void,
): ColumnDef<ExhibitListItem>[] {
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
            header: "전시 제목",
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
            header: "기간",
            size: 180,
            meta: { sortField: "startDate" },
        },
        {
            id: "region",
            header: "국가/지역",
            size: 110,
            accessorFn: (row) =>
                [row.country, row.region].filter(Boolean).join(" / ") || "-",
        },
        {
            accessorKey: "genres",
            header: "장르",
            size: 160,
            cell: ({ getValue }) => {
                const genres = getValue<string[]>();
                return genres?.length ? genres.join(", ") : "-";
            },
        },
        {
            accessorKey: "hallName",
            header: "전시관",
            size: 140,
            cell: ({ getValue }) => getValue<string>() || "-",
        },
        {
            accessorKey: "status",
            header: "상태",
            size: 110,
            cell: ({ getValue }) => {
                const meta = EXHIBIT_STATUS_META[getValue<ExhibitStatus>()];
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
            size: 150,
            cell: ({ row }) => <ExhibitActionsCell exhibit={row.original} />,
        },
    ];
}