"use client";

import { useExhibits } from "@/features/exhibit-list/model/use-exhibits";
import { hasActiveFilters, useExhibitListQuery } from "@/features/exhibit-list/model/use-exhibit-list-query";
import { ExhibitListTable } from "@/features/exhibit-list/ui/exhibit-list-table";
import { Pagination } from "@/shared/ui/pagination";
import { ExhibitFilterBar } from "@/features/exhibit-list/ui/exhibit-filter-bar";
import { useState } from "react";
import { RowSelectionState } from "@tanstack/react-table";
import { BulkDeleteConfirmDialog } from "@/features/exhibit-delete/ui/bulk-delete-confirm-dialog";
import { PAGE_SIZE_ALL, PAGE_SIZE_OPTIONS, PageSize } from "@/features/exhibit-list/lib/page-size-options";
import { PageSizeSelector } from "@/shared/ui/page-size-selector";
import Link from "next/link";
import { ExhibitDetailModal } from "@/features/exhibit-detail/ui/exhibit-detail-modal";
import { CloudDownload, FileSpreadsheet, PlusCircle } from "lucide-react";

export function ExhibitListSection() {

    const { query, filters, setPage, setSort, setPageSize } = useExhibitListQuery();
    const { data, isLoading, isError, error, isFetching } = useExhibits(query);
    const [rowSelection, setRowSelection] = useState<RowSelectionState>({});
    const [bulkDeleteOpen, setBulkDeleteOpen] = useState(false);
    const [detailId, setDetailId] = useState<number | null>(null);

    const items = data?.items ?? [];
    const isEmpty = items.length === 0;
    const filtered = hasActiveFilters(filters);
    const totalElements = data?.totalElements ?? 0;

    const selectedIds = Object.entries(rowSelection)
        .filter(([, selected]) => selected)
        .map(([id]) => Number(id));

    if (isLoading) {
        return <TableSkeleton />;
    }

    if (isError) {
        return (
            <p className="text-body-01-regular text-red-500">
                에러: {error.message}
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
                            선택 삭제 ({selectedIds.length})
                        </button>
                    )}
                </div>
                <div className="flex items-center gap-2">
                    <span className="text-body-03-regular text-text-secondary">
                        총 {totalElements}건
                    </span>
                    <PageSizeSelector
                        value={query.size}
                        options={PAGE_SIZE_OPTIONS}
                        onChange={(s) => setPageSize(s as PageSize)}
                        formatLabel={(s) => s === PAGE_SIZE_ALL ? "전체 보기" : `${s}개씩 보기`}
                    />
                    <Link
                        href="/admin/exhibits/opendata"
                        className="flex items-center justify-center rounded-md border border-gray-200 p-2 hover:bg-gray-50"
                        title="공공 데이터 가져오기"
                        aria-label="공공 데이터 가져오기"
                    >
                        <CloudDownload className="h-4 w-4 text-text-secondary" />
                    </Link>
                    <Link
                        href="/admin/exhibits/new"
                        className="flex items-center justify-center rounded-md border border-gray-200 p-2 hover:bg-gray-50"
                        title="엑셀 일괄 업로드"
                    >
                        <FileSpreadsheet className="h-4 w-4 text-text-secondary" />
                    </Link>
                    <Link
                        href="/admin/exhibits/create"
                        className="flex items-center gap-1.5 rounded-md bg-primary-300 px-4 py-2 text-body-02-regular text-white hover:opacity-90"
                    >
                        <PlusCircle className="h-4 w-4" />
                        전시 등록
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
                            onTitleClick={(id) => setDetailId(id)}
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

            <BulkDeleteConfirmDialog
                exhibitIds={selectedIds}
                open={bulkDeleteOpen}
                onOpenChange={setBulkDeleteOpen}
                onSuccess={() => setRowSelection({})}
            />
            <ExhibitDetailModal
                exhibitId={detailId}
                open={detailId !== null}
                onClose={() => setDetailId(null)}
            />
        </div>
    );
}

interface EmptyStateProps {
    filtered: boolean;
}

function EmptyState({ filtered }: EmptyStateProps) {
    const message = filtered ? "해당 조건에 일치하는 전시가 없습니다." : "등록된 전시가 없습니다.";

    return (
        <p className="py-12 text-center text-body-01-regular text-text-secondary">
            {message}
        </p>
    );
}

function TableSkeleton() {
    return (
        <div className="flex flex-col gap-3">
            {Array.from({ length: 5 }).map((_, index) => (
                <div key={index} className="h-12 animate-pulse bg-gray-50" />
            ))}
        </div>
    );
}
