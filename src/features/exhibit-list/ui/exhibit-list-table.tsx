
"use client";

import {
    flexRender,
    getCoreRowModel,
    OnChangeFn,
    RowSelectionState,
    useReactTable,
} from "@tanstack/react-table";
import { useMemo, type ReactNode } from "react";
import { useTranslations } from "next-intl";
import { ArrowDown, ArrowUp, ArrowUpDown } from "lucide-react";
import type { ExhibitListItem, ExhibitSortField } from "@/entities/exhibit/model/types";
import type { SortDirection } from "@/shared/api/types";
import { createExhibitColumns } from "@/features/exhibit-list/lib/exhibit-columns";

interface ExhibitListTableProps {
    exhibits: ExhibitListItem[];
    sort: ExhibitSortField;
    direction: SortDirection;
    onSortChange: (sort: ExhibitSortField, direction: SortDirection) => void;
    rowSelection: RowSelectionState;
    onRowSelectionChange: OnChangeFn<RowSelectionState>;
    onTitleClick: (id: number) => void;
    renderActions: (exhibit: ExhibitListItem) => ReactNode;
}

const ALIGN_CLASS = {
    left: "text-left",
    center: "text-center",
    right: "text-right",
} as const;

export function ExhibitListTable({
    exhibits,
    sort,
    direction,
    onSortChange,
    rowSelection,
    onRowSelectionChange,
    onTitleClick,
    renderActions,
}: ExhibitListTableProps) {
    const t = useTranslations("exhibit.list");
    const columns = useMemo(
        () => createExhibitColumns({ t, onTitleClick, renderActions }),
        [t, onTitleClick, renderActions],
    );

    // eslint-disable-next-line react-hooks/incompatible-library -- TanStack Table은 아직 React Compiler와 호환되는 대체 API가 없다
    const table = useReactTable({
        data: exhibits,
        columns,
        defaultColumn: { meta: { align: "center" } },
        state: { rowSelection },
        enableRowSelection: true,
        onRowSelectionChange,
        getRowId: (row) => String(row.exhibitId),
        getCoreRowModel: getCoreRowModel(),
    });

    return (
        <div className="overflow-x-auto">
            <table className="w-full min-w-[1100px] table-fixed border-collapse">
                <thead>
                    {table.getHeaderGroups().map((headerGroup) => (
                        <tr
                            key={headerGroup.id}
                            className="border-b border-gray-100 text-body-02-regular text-text-secondary"
                        >
                            {headerGroup.headers.map((header) => {
                                const meta = header.column.columnDef.meta;
                                const align = meta?.align ?? "left";
                                const sortField = meta?.sortField;
                                const isActive = sortField === sort;

                                const handleSort = () => {
                                    if (!sortField) return;
                                    const nextDirection: SortDirection =
                                        isActive && direction === "DESC" ? "ASC" : "DESC";
                                    onSortChange(sortField, nextDirection);
                                };

                                return (
                                    <th
                                        key={header.id}
                                        style={{ width: header.getSize() }}
                                        className={`px-4 py-3 font-medium ${ALIGN_CLASS[align]}`}
                                    >
                                        {sortField ? (
                                            <button
                                                type="button"
                                                onClick={handleSort}
                                                className="inline-flex items-center gap-1 hover:text-text-primary"
                                            >
                                                {flexRender(header.column.columnDef.header, header.getContext())}
                                                <SortIcon active={isActive} direction={direction} />
                                            </button>
                                        ) : (
                                            flexRender(header.column.columnDef.header, header.getContext())
                                        )}
                                    </th>
                                );
                            })}
                        </tr>
                    ))}
                </thead>
                <tbody>
                    {table.getRowModel().rows.map((row) => (
                        <tr
                            key={row.id}
                            className="border-b border-gray-50 text-body-01-regular text-text-primary"
                        >
                            {row.getVisibleCells().map((cell) => {
                                const align = cell.column.columnDef.meta?.align ?? "left";
                                return (
                                    <td
                                        key={cell.id}
                                        className={`truncate px-4 py-4 ${ALIGN_CLASS[align]}`}
                                    >
                                        {flexRender(cell.column.columnDef.cell, cell.getContext())}
                                    </td>
                                );
                            })}
                        </tr>
                    ))}
                </tbody>
            </table>
        </div>
    );
}

interface SortIconProps {
    active: boolean;
    direction: SortDirection;
}

function SortIcon({ active, direction }: SortIconProps) {
    if (!active) return <ArrowUpDown className="h-3.5 w-3.5 opacity-40" />;
    return direction === "DESC" ? (
        <ArrowUp className="h-3.5 w-3.5" />
    ) : (
        <ArrowDown className="h-3.5 w-3.5" />
    );
}