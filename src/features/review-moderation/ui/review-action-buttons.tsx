"use client";

import { useState } from "react";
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
                    <Button size="sm" variant="primary" onClick={handleApprove} disabled={approve.isPending}>승인</Button>
                    <Button size="sm" variant="outline" onClick={() => setRejectOpen(true)}>반려</Button>
                </>
            ) : (
                <Button size="sm" variant="outline" onClick={() => setDeleteOpen(true)}>삭제</Button>
            )}

            <RejectReviewDialog reviewId={review.reviewId} open={rejectOpen} onOpenChange={setRejectOpen} onSuccess={onDone} />
            <ConfirmDialog
                open={deleteOpen}
                title="리뷰를 삭제하시겠습니까?"
                description="삭제된 리뷰는 복구할 수 없으며 작성자에게 리뷰 삭제 알림이 발송됩니다."
                confirmVariant="danger"
                onConfirm={handleDelete}
                onCancel={() => setDeleteOpen(false)}
            />
        </div>
    );
}