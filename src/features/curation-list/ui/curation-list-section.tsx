"use client";

import { useState } from "react";
import Link from "next/link";
import { PlusCircle } from "lucide-react";
import { useCurations } from "@/features/curation-list/model/use-curations";
import { hasActiveFilters, useCurationListQuery } from "@/features/curation-list/model/use-curation-list-query";
import { useDeleteCuration, useBulkDeleteCurations } from "@/features/curation-list/model/use-delete-curation";
import { CurationFilterBar } from "@/features/curation-list/ui/curation-filter-bar";
import { CurationListTable } from "@/features/curation-list/ui/curation-list-table";
import { PageSizeSelector } from "@/shared/ui/page-size-selector";
import { Pagination } from "@/shared/ui/pagination";
import { ConfirmDialog } from "@/shared/ui/confirm-dialog";
import type { CurationListItem } from "@/entities/curation/model/types";

const PAGE_SIZE_OPTIONS = [10, 50, 100];

export function CurationListSection() {
    const { query, filters, setPage, setPageSize } = useCurationListQuery();
    const { data, isLoading, isError, error, isFetching } = useCurations(query);
    const [selectedIds, setSelectedIds] = useState<Set<number>>(new Set());
    const [bulkDeleteOpen, setBulkDeleteOpen] = useState(false);
    const [deleteTarget, setDeleteTarget] = useState<CurationListItem | null>(null);

    const deleteOne = useDeleteCuration();
    const deleteBulk = useBulkDeleteCurations();

    const items = data?.items ?? [];
    const isEmpty = items.length === 0;
    const filtered = hasActiveFilters(filters);
    const totalElements = data?.totalElements ?? 0;
    const allSelected = items.length > 0 && items.every((c) => selectedIds.has(c.curationId));

    const toggle = (id: number) =>
        setSelectedIds((prev) => {
            const next = new Set(prev);
            if (next.has(id)) next.delete(id);
            else next.add(id);
            return next;
        });

    const toggleAll = () =>
        setSelectedIds((prev) => {
            const next = new Set(prev);
            const all = items.every((c) => prev.has(c.curationId));
            items.forEach((c) => (all ? next.delete(c.curationId) : next.add(c.curationId)));
            return next;
        });

    const handleBulkDelete = () =>
        deleteBulk.mutate([...selectedIds], {
            onSuccess: () => { setBulkDeleteOpen(false); setSelectedIds(new Set()); },
        });

    const handleDeleteOne = () => {
        if (!deleteTarget) return;
        deleteOne.mutate(deleteTarget.curationId, { onSuccess: () => setDeleteTarget(null) });
    };

    if (isLoading) return <TableSkeleton />;
    if (isError) return <p className="text-body-01-regular text-red-500">에러: {error.message}</p>;

    return (
        <div className="flex flex-col gap-4">
            <CurationFilterBar />

            <div className="flex items-center justify-between gap-3">
                <div className="flex items-center gap-3">
                    {selectedIds.size > 0 && (
                        <button type="button" onClick={() => setBulkDeleteOpen(true)}
                            className="rounded-md border border-gray-200 px-3 py-1.5 text-body-02-regular text-text-primary hover:bg-gray-50">
                            선택 삭제 ({selectedIds.size})
                        </button>
                    )}
                </div>
                <div className="flex items-center gap-2">
                    <span className="text-body-03-regular text-text-secondary">총 {totalElements}건</span>
                    <PageSizeSelector value={query.size} options={PAGE_SIZE_OPTIONS} onChange={setPageSize} />
                    <Link href="/admin/curations/create" prefetch={false}
                        className="flex items-center gap-1.5 rounded-md bg-primary-300 px-4 py-2 text-body-02-regular text-white hover:opacity-90">
                        <PlusCircle className="h-4 w-4" />
                        큐레이션 등록
                    </Link>
                </div>
            </div>

            <div className={isFetching ? "opacity-60 transition-opacity" : ""}>
                {isEmpty ? (
                    <p className="py-12 text-center text-body-01-regular text-text-secondary">
                        {filtered ? "해당 조건에 일치하는 큐레이션이 없습니다." : "등록된 큐레이션이 없습니다."}
                    </p>
                ) : (
                    <>
                        <CurationListTable
                            curations={items}
                            selectedIds={selectedIds}
                            allSelected={allSelected}
                            onToggle={toggle}
                            onToggleAll={toggleAll}
                            onDelete={setDeleteTarget}
                        />
                        <Pagination
                            currentPage={(data?.page ?? 0) + 1}
                            totalPages={data?.totalPages ?? 1}
                            onPageChange={setPage}
                        />
                    </>
                )}
            </div>

            <ConfirmDialog
                open={bulkDeleteOpen}
                title="선택한 큐레이션을 삭제하시겠습니까?"
                description={`선택한 ${selectedIds.size}개가 삭제됩니다. 되돌릴 수 없습니다.`}
                confirmVariant="danger"
                onConfirm={handleBulkDelete}
                onCancel={() => setBulkDeleteOpen(false)}
            />
            <ConfirmDialog
                open={deleteTarget !== null}
                title="큐레이션을 삭제하시겠습니까?"
                description={deleteTarget ? `"${deleteTarget.title}" 큐레이션이 삭제됩니다.` : ""}
                confirmVariant="danger"
                onConfirm={handleDeleteOne}
                onCancel={() => setDeleteTarget(null)}
            />
        </div>
    );
}

function TableSkeleton() {
    return (
        <div className="flex flex-col gap-3">
            {Array.from({ length: 5 }).map((_, i) => (
                <div key={i} className="h-12 animate-pulse bg-gray-50" />
            ))}
        </div>
    );
}