"use client";

import { useState } from "react";
import { useTranslations } from "next-intl";
import { Button } from "@/shared/ui/button";
import { ConfirmDialog } from "@/shared/ui/confirm-dialog";
import { RejectReviewDialog } from "@/features/review-moderation/ui/reject-review-dialog";
import { useApproveReview, useDeleteReview } from "@/features/review-moderation/model/use-review-mutations";
import type { ReviewListItem } from "@/entities/review/model/types";

interface ReviewActionButtonsProps {
    review: Pick<ReviewListItem, "reviewId" | "status">;
    onDone?: () => void;
}

export function ReviewActionButtons({ review, onDone }: ReviewActionButtonsProps) {
    const t = useTranslations("review.actions");
    const tCommon = useTranslations("common");
    const [rejectOpen, setRejectOpen] = useState(false);
    const [deleteOpen, setDeleteOpen] = useState(false);
    const approve = useApproveReview();
    const remove = useDeleteReview();

    const handleApprove = () => approve.mutate(review.reviewId, { onSuccess: onDone });
    const handleDelete = () =>
        remove.mutate(review.reviewId, {
            onSuccess: () => {
                setDeleteOpen(false);
                onDone?.();
            },
        });

    return (
        <div className="flex items-center justify-center gap-1.5">
            {review.status === "PENDING" ? (
                <>
                    <Button size="sm" variant="primary" onClick={handleApprove} disabled={approve.isPending}>{t("approve")}</Button>
                    <Button size="sm" variant="outline" onClick={() => setRejectOpen(true)}>{t("reject")}</Button>
                </>
            ) : (
                <Button size="sm" variant="outline" onClick={() => setDeleteOpen(true)}>{tCommon("delete")}</Button>
            )}

            <RejectReviewDialog reviewId={review.reviewId} open={rejectOpen} onOpenChange={setRejectOpen} onSuccess={onDone} />
            <ConfirmDialog
                open={deleteOpen}
                title={t("deleteTitle")}
                description={t("deleteDescription")}
                confirmVariant="danger"
                onConfirm={handleDelete}
                onCancel={() => setDeleteOpen(false)}
            />
        </div>
    );
}