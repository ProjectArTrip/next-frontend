"use client";

import { useTranslations } from "next-intl";
import { PlusCircle } from "lucide-react";
import { useNotices } from "@/features/notice-list/model/use-notices";
import { useNoticeListQuery } from "@/features/notice-list/model/use-notice-list-query";
import { NoticeListTable } from "@/features/notice-list/ui/notice-list-table";
import { Pagination } from "@/shared/ui/pagination";
import { Button } from "@/shared/ui/button";
import { ListSkeleton } from "@/shared/ui/skeleton";
import type { NoticeListItem } from "@/entities/notice/model/types";

const PAGE_SIZE = 10;

interface NoticeListSectionProps {
    onCreate: () => void;
    onEdit: (notice: NoticeListItem) => void;
}

export function NoticeListSection({ onCreate, onEdit }: NoticeListSectionProps) {
    const t = useTranslations("notice.list");
    const tCommon = useTranslations("common");
    const { page, setPage } = useNoticeListQuery();
    const { data, isLoading, isError, error, isFetching } = useNotices({ page, size: PAGE_SIZE });

    const items = data?.items ?? [];
    const isEmpty = items.length === 0;
    const startNo = (page - 1) * PAGE_SIZE + 1;

    if (isLoading) return <ListSkeleton />;
    if (isError) return <p className="text-body-01-regular text-red-500">{tCommon("errorMessage", { message: error.message })}</p>;

    return (
        <div className="flex flex-col gap-4">
            <div className="flex justify-end">
                <Button variant="primary" className="text-white" onClick={onCreate}>
                    <PlusCircle className="h-4 w-4" />
                    {t("create")}
                </Button>
            </div>

            <div className={isFetching ? "opacity-60 transition-opacity" : ""}>
                {isEmpty ? (
                    <p className="py-12 text-center text-body-01-regular text-text-secondary">{t("empty")}</p>
                ) : (
                    <>
                        <NoticeListTable notices={items} startNo={startNo} onEdit={onEdit} />
                        <Pagination
                            currentPage={(data?.page ?? 0) + 1}
                            totalPages={data?.totalPages ?? 1}
                            onPageChange={setPage}
                        />
                    </>
                )}
            </div>
        </div>
    );
}