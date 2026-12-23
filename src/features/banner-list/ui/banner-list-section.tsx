"use client";

import { useState } from "react";
import { useTranslations } from "next-intl";
import type { BannerListItem } from "@/entities/banner/model/types";
import { BANNER_PAGE_SIZE } from "@/features/banner-list/lib/page-size";
import { useBannerListQuery } from "@/features/banner-list/model/use-banner-list-query";
import { useDeleteBanner } from "@/features/banner-list/model/use-banner-mutations";
import { useBanners } from "@/features/banner-list/model/use-banners";
import { BannerListTable } from "@/features/banner-list/ui/banner-list-table";
import { getApiErrorMessage } from "@/shared/api/error-message";
import { ConfirmDialog } from "@/shared/ui/confirm-dialog";
import { Pagination } from "@/shared/ui/pagination";
import { ListSkeleton } from "@/shared/ui/skeleton";
import { PlusCircle } from "lucide-react";
import { Button } from "@/shared/ui/button";

interface BannerListSectionProps {
    onCreate: () => void;
    onEdit: (banner: BannerListItem) => void;
}

export function BannerListSection({ onCreate, onEdit }: BannerListSectionProps) {
    const t = useTranslations("banner.list");
    const tCommon = useTranslations("common");
    const { page, setPage } = useBannerListQuery();
    const { data, isLoading, isError, error, isFetching } = useBanners({ page, size: BANNER_PAGE_SIZE });
    const [deleteTarget, setDeleteTarget] = useState<BannerListItem | null>(null);
    const remove = useDeleteBanner();

    if (isLoading) return <ListSkeleton />;
    if (isError) {
        return (
            <p className="text-body-01-regular text-red-500">
                {tCommon("errorMessage", { message: error.message })}
            </p>
        );
    }

    const items = data?.items ?? [];

    const handleDelete = () => {
        if (!deleteTarget || remove.isPending) return;
        const leavesEmptyPage = items.length === 1 && page > 1;
        remove.mutate(deleteTarget.bannerId, {
            onSuccess: () => {
                if (leavesEmptyPage) setPage(page - 1);
            },
            onSettled: () => setDeleteTarget(null),
        });
    };

    return (
        <div className="flex flex-col gap-4">
            <div className="flex items-center justify-between">
                <span className="text-body-02-regular text-text-secondary">
                    {tCommon("totalCount", { count: data?.totalElements ?? 0 })}
                </span>
                <Button variant="primary" className="text-white" onClick={onCreate}>
                    <PlusCircle className="h-4 w-4" />
                    {t("create")}
                </Button>
            </div>

            {remove.error && (
                <p role="alert" className="text-body-02-regular text-red-500">
                    {getApiErrorMessage(remove.error) ?? t("deleteFailed")}
                </p>
            )}

            <div className={isFetching ? "opacity-60 transition-opacity" : ""}>
                {items.length === 0 ? (
                    <p className="py-12 text-center text-body-01-regular text-text-secondary">{t("empty")}</p>
                ) : (
                    <>
                        <BannerListTable banners={items} onEdit={onEdit} onDelete={setDeleteTarget} />
                        <Pagination
                            currentPage={(data?.page ?? 0) + 1}
                            totalPages={data?.totalPages ?? 1}
                            onPageChange={setPage}
                        />
                    </>
                )}
            </div>

            <ConfirmDialog
                open={deleteTarget !== null}
                title={t("deleteTitle")}
                description={deleteTarget ? t("deleteDescription", { title: deleteTarget.title }) : ""}
                confirmLabel={remove.isPending ? tCommon("deleting") : tCommon("delete")}
                confirmVariant="danger"
                onConfirm={handleDelete}
                onCancel={() => setDeleteTarget(null)}
            />
        </div>
    );
}
