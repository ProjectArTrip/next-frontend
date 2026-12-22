"use client";

import type { ReactNode } from "react";
import { useTranslations } from "next-intl";
import { Dialog, DialogContent, DialogHeader, DialogTitle } from "@/shared/ui/dialog";
import { DetailSkeleton } from "@/shared/ui/skeleton";
import type { ReviewDetail } from "@/entities/review/model/types";
import { REVIEW_STATUS_CLASS } from "@/entities/review/lib/review-status-class";
import { useReviewDetail } from "@/features/review-detail/model/use-review-detail";

interface ReviewDetailModalProps {
    reviewId: number | null;
    open: boolean;
    onClose: () => void;
    renderActions: (review: ReviewDetail, onDone: () => void) => ReactNode;
}

export function ReviewDetailModal({ reviewId, open, onClose, renderActions }: ReviewDetailModalProps) {
    return (
        <Dialog open={open} onOpenChange={(v) => { if (!v) onClose(); }}>
            <DialogContent className="max-h-[90vh] max-w-2xl overflow-y-auto">
                {reviewId !== null && <ModalBody reviewId={reviewId} onClose={onClose} renderActions={renderActions} />}
            </DialogContent>
        </Dialog>
    );
}

function ModalBody({
    reviewId,
    onClose,
    renderActions,
}: Pick<ReviewDetailModalProps, "onClose" | "renderActions"> & { reviewId: number }) {
    const t = useTranslations("review.detail");
    const tCommon = useTranslations("common");
    const { data, isLoading, isError, error } = useReviewDetail(reviewId);

    return (
        <>
            <DialogHeader>
                <DialogTitle>{data?.exhibitTitle ?? t("title")}</DialogTitle>
            </DialogHeader>

            {isLoading && <DetailSkeleton />}
            {isError && <p className="py-8 text-center text-body-02-regular text-red-500">{t("loadFailed", { message: error instanceof Error ? error.message : tCommon("unknownError") })}</p>}
            {data && <Body review={data} onClose={onClose} renderActions={renderActions} />}
        </>
    );
}

function Body({
    review,
    onClose,
    renderActions,
}: Pick<ReviewDetailModalProps, "onClose" | "renderActions"> & { review: ReviewDetail }) {
    const t = useTranslations("review");
    const tCommon = useTranslations("common");

    return (
        <div className="flex flex-col gap-6">
            <dl className="grid grid-cols-2 gap-3 border-b border-gray-100 pb-4 sm:grid-cols-5">
                <Field label={t("detail.nickname")} value={review.nickname} />
                <Field label={t("detail.visitDate")} value={review.visitDate?.slice(0, 10)} />
                <Field label={t("detail.createdAt")} value={review.createdAt?.slice(0, 10)} />
                <Field label={t("detail.stampIssued")} value={review.stampIssued ? t("stamp.issued") : t("stamp.notIssued")} />
                <div className="flex flex-col gap-0.5">
                    <dt className="text-body-03-regular text-text-secondary">{t("detail.status")}</dt>
                    <dd>
                        <span className={`inline-flex rounded-full px-2.5 py-0.5 text-body-02-bold ${REVIEW_STATUS_CLASS[review.status]}`}>
                            {t(`status.${review.status}`)}
                        </span>
                    </dd>
                </div>
            </dl>

            <p className="whitespace-pre-line text-body-01-regular text-text-primary">{review.content || "-"}</p>

            {review.status === "REJECTED" && review.rejectionReason && (
                <p className="rounded-md bg-red-50 px-3 py-2 text-body-02-regular text-red-600">
                    {t("detail.rejectionReason", { reason: review.rejectionReason })}
                </p>
            )}

            {review.imageUrls?.length > 0 ? (
                <div className="grid grid-cols-2 gap-3 sm:grid-cols-4">
                    {review.imageUrls.map((url) => (
                        // eslint-disable-next-line @next/next/no-img-element
                        <img
                            key={url}
                            src={url}
                            alt={t("detail.imageAlt")}
                            referrerPolicy="no-referrer"
                            className="aspect-square w-full rounded-lg border border-gray-100 object-cover"
                        />
                    ))}
                </div>
            ) : (
                <p className="text-body-02-regular text-text-secondary">{t("detail.noImages")}</p>
            )}

            <div className="flex justify-end gap-2 border-t border-gray-100 pt-4">
                <button
                    type="button"
                    onClick={onClose}
                    className="rounded-md border border-gray-200 px-4 py-2 text-body-02-regular text-text-primary hover:bg-gray-50"
                >
                    {tCommon("close")}
                </button>
                {renderActions(review, onClose)}
            </div>
        </div>
    );
}

function Field({ label, value }: { label: string; value?: string | null }) {
    return (
        <div className="flex flex-col gap-0.5">
            <dt className="text-body-03-regular text-text-secondary">{label}</dt>
            <dd className="text-body-02-regular text-text-primary">{value || "-"}</dd>
        </div>
    );
}