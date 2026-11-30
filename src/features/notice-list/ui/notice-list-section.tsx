"use client";

import { useState } from "react";
import { PlusCircle } from "lucide-react";
import { useNotices } from "@/features/notice-list/model/use-notices";
import { useNoticeListQuery } from "@/features/notice-list/model/use-notice-list-query";
import { NoticeListTable } from "@/features/notice-list/ui/notice-list-table";
import { NoticeFormModal } from "@/features/notice-write/ui/notice-form-modal";
import { Pagination } from "@/shared/ui/pagination";
import { Button } from "@/shared/ui/button";
import type { NoticeListItem } from "@/entities/notice/model/types";

const PAGE_SIZE = 10;

export function NoticeListSection() {
    const { page, setPage } = useNoticeListQuery();
    const { data, isLoading, isError, error, isFetching } = useNotices({ page, size: PAGE_SIZE });
    const [formOpen, setFormOpen] = useState(false);
    const [editing, setEditing] = useState<NoticeListItem | null>(null);

    const items = data?.items ?? [];
    const isEmpty = items.length === 0;
    const startNo = (page - 1) * PAGE_SIZE + 1;

    const openCreate = () => { setEditing(null); setFormOpen(true); };
    const openEdit = (notice: NoticeListItem) => { setEditing(notice); setFormOpen(true); };

    if (isLoading) return <TableSkeleton />;
    if (isError) return <p className="text-body-01-regular text-red-500">에러: {error.message}</p>;

    return (
        <div className="flex flex-col gap-4">
            <div className="flex justify-end">
                <Button variant="primary" className="text-white" onClick={openCreate}>
                    <PlusCircle className="h-4 w-4" />
                    공지 작성
                </Button>
            </div>

            <div className={isFetching ? "opacity-60 transition-opacity" : ""}>
                {isEmpty ? (
                    <p className="py-12 text-center text-body-01-regular text-text-secondary">등록된 공지가 없습니다.</p>
                ) : (
                    <>
                        <NoticeListTable notices={items} startNo={startNo} onEdit={openEdit} />
                        <Pagination
                            currentPage={(data?.page ?? 0) + 1}
                            totalPages={data?.totalPages ?? 1}
                            onPageChange={setPage}
                        />
                    </>
                )}
            </div>

            <NoticeFormModal open={formOpen} notice={editing} onOpenChange={setFormOpen} />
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