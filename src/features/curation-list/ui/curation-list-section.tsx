"use client";

import { useState } from "react";
import { useTranslations } from "next-intl";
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
import { ListSkeleton } from "@/shared/ui/skeleton";
import type { CurationListItem } from "@/entities/curation/model/types";

const PAGE_SIZE_OPTIONS = [10, 50, 100];

export function CurationListSection() {
    const t = useTranslations("curation.list");
    const tCommon = useTranslations("common");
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

    if (isLoading) return <ListSkeleton />;
    if (isError) return <p className="text-body-01-regular text-red-500">{tCommon("errorMessage", { message: error.message })}</p>;

    return (
        <div className="flex flex-col gap-4">
            <CurationFilterBar />

            <div className="flex items-center justify-between gap-3">
                <div className="flex items-center gap-3">
                    {selectedIds.size > 0 && (
                        <button type="button" onClick={() => setBulkDeleteOpen(true)}
                            className="rounded-md border border-gray-200 px-3 py-1.5 text-body-02-regular text-text-primary hover:bg-gray-50">
                            {tCommon("deleteSelected", { count: selectedIds.size })}
                        </button>
                    )}
                </div>
                <div className="flex items-center gap-2">
                    <span className="text-body-03-regular text-text-secondary">{tCommon("totalCount", { count: totalElements })}</span>
                    <PageSizeSelector value={query.size} options={PAGE_SIZE_OPTIONS} onChange={setPageSize} />
                    <Link href="/admin/curations/create" prefetch={false}
                        className="flex items-center gap-1.5 rounded-md bg-primary-300 px-4 py-2 text-body-02-regular text-white hover:opacity-90">
                        <PlusCircle className="h-4 w-4" />
                        {t("create")}
                    </Link>
                </div>
            </div>

            <div className={isFetching ? "opacity-60 transition-opacity" : ""}>
                {isEmpty ? (
                    <p className="py-12 text-center text-body-01-regular text-text-secondary">
                        {filtered ? t("emptyFiltered") : t("empty")}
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
                title={t("bulkDeleteTitle")}
                description={t("bulkDeleteDescription", { count: selectedIds.size })}
                confirmVariant="danger"
                onConfirm={handleBulkDelete}
                onCancel={() => setBulkDeleteOpen(false)}
            />
            <ConfirmDialog
                open={deleteTarget !== null}
                title={t("deleteTitle")}
                description={deleteTarget ? t("deleteDescription", { title: deleteTarget.title }) : ""}
                confirmVariant="danger"
                onConfirm={handleDeleteOne}
                onCancel={() => setDeleteTarget(null)}
            />
        </div>
    );
}