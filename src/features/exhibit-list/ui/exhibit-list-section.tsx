"use client";

import { useExhibits } from "@/features/exhibit-list/model/use-exhibits";
import { hasActiveFilters, useExhibitListQuery } from "@/features/exhibit-list/model/use-exhibit-list-query";
import { ExhibitListTable } from "@/features/exhibit-list/ui/exhibit-list-table";
import { Pagination } from "@/shared/ui/pagination";
import { ExhibitFilterBar } from "@/features/exhibit-list/ui/exhibit-filter-bar";
import { useState, type ReactNode } from "react";
import { useTranslations } from "next-intl";
import { RowSelectionState } from "@tanstack/react-table";
import { PAGE_SIZE_ALL, PAGE_SIZE_OPTIONS, PageSize } from "@/features/exhibit-list/lib/page-size-options";
import { PageSizeSelector } from "@/shared/ui/page-size-selector";
import { ListSkeleton } from "@/shared/ui/skeleton";
import Link from "next/link";
import type { ExhibitListItem } from "@/entities/exhibit/model/types";
import { CloudDownload, FileSpreadsheet, PlusCircle } from "lucide-react";

interface ExhibitListSectionProps {
    onTitleClick: (id: number) => void;
    renderActions: (exhibit: ExhibitListItem) => ReactNode;
    renderBulkDeleteDialog: (props: {
        exhibitIds: number[];
        open: boolean;
        onOpenChange: (open: boolean) => void;
        onSuccess: () => void;
    }) => ReactNode;
}

export function ExhibitListSection({ onTitleClick, renderActions, renderBulkDeleteDialog }: ExhibitListSectionProps) {
    const t = useTranslations("exhibit.list");
    const tCommon = useTranslations("common");
    const { query, filters, setPage, setSort, setPageSize } = useExhibitListQuery();
    const { data, isLoading, isError, error, isFetching } = useExhibits(query);
    const [rowSelection, setRowSelection] = useState<RowSelectionState>({});
    const [bulkDeleteOpen, setBulkDeleteOpen] = useState(false);

    const items = data?.items ?? [];
    const isEmpty = items.length === 0;
    const filtered = hasActiveFilters(filters);
    const totalElements = data?.totalElements ?? 0;

    const selectedIds = Object.entries(rowSelection)
        .filter(([, selected]) => selected)
        .map(([id]) => Number(id));

    if (isLoading) {
        return <ListSkeleton />;
    }

    if (isError) {
        return (
            <p className="text-body-01-regular text-red-500">
                {tCommon("errorMessage", { message: error.message })}
            </p>
        );
    }

    return (
        <div className="flex flex-col gap-4">
            <ExhibitFilterBar />

            <div className="flex items-center justify-between gap-3">
                <div className="flex items-center gap-3">
                    {selectedIds.length > 0 && (
                        <button
                            type="button"
                            onClick={() => setBulkDeleteOpen(true)}
                            className="rounded-md border border-gray-200 px-3 py-1.5 text-body-02-regular text-text-primary hover:bg-gray-50"
                        >
                            {tCommon("deleteSelected", { count: selectedIds.length })}
                        </button>
                    )}
                </div>
                <div className="flex items-center gap-2">
                    <span className="text-body-03-regular text-text-secondary">
                        {tCommon("totalCount", { count: totalElements })}
                    </span>
                    <PageSizeSelector
                        value={query.size}
                        options={PAGE_SIZE_OPTIONS}
                        onChange={(s) => setPageSize(s as PageSize)}
                        formatLabel={(s) => s === PAGE_SIZE_ALL ? tCommon("pageSizeAll") : tCommon("pageSize", { size: s })}
                    />
                    <Link
                        href="/admin/exhibits/opendata"
                        className="flex items-center justify-center rounded-md border border-gray-200 p-2 hover:bg-gray-50"
                        title={t("openData")}
                        aria-label={t("openData")}
                    >
                        <CloudDownload className="h-4 w-4 text-text-secondary" />
                    </Link>
                    <Link
                        href="/admin/exhibits/new"
                        className="flex items-center justify-center rounded-md border border-gray-200 p-2 hover:bg-gray-50"
                        title={t("xlsxUpload")}
                        aria-label={t("xlsxUpload")}
                    >
                        <FileSpreadsheet className="h-4 w-4 text-text-secondary" />
                    </Link>
                    <Link
                        href="/admin/exhibits/create"
                        className="flex items-center gap-1.5 rounded-md bg-primary-300 px-4 py-2 text-body-02-regular text-white hover:opacity-90"
                    >
                        <PlusCircle className="h-4 w-4" />
                        {t("create")}
                    </Link>
                </div>
            </div>

            <div className={isFetching ? "opacity-60 transition-opacity" : ""}>
                {isEmpty ? (
                    <EmptyState filtered={filtered} />
                ) : (
                    <>
                        <ExhibitListTable
                            exhibits={items}
                            sort={query.sort}
                            direction={query.direction}
                            onSortChange={setSort}
                            rowSelection={rowSelection}
                            onRowSelectionChange={setRowSelection}
                            onTitleClick={onTitleClick}
                            renderActions={renderActions}
                        />
                        {query.size !== PAGE_SIZE_ALL && (
                            <Pagination
                                currentPage={(data?.page ?? 0) + 1}
                                totalPages={data?.totalPages ?? 1}
                                onPageChange={setPage}
                            />
                        )}
                    </>
                )}
            </div>

            {renderBulkDeleteDialog({
                exhibitIds: selectedIds,
                open: bulkDeleteOpen,
                onOpenChange: setBulkDeleteOpen,
                onSuccess: () => setRowSelection({}),
            })}
        </div>
    );
}

interface EmptyStateProps {
    filtered: boolean;
}

function EmptyState({ filtered }: EmptyStateProps) {
    const t = useTranslations("exhibit.list");
    const message = filtered ? t("emptyFiltered") : t("empty");

    return (
        <p className="py-12 text-center text-body-01-regular text-text-secondary">
            {message}
        </p>
    );
}
