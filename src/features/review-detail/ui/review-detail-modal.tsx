"use client";

import { Dialog, DialogContent, DialogHeader, DialogTitle } from "@/shared/ui/dialog";
import type { ReviewDetail } from "@/entities/review/model/types";
import { REVIEW_STATUS_META } from "@/features/review-list/lib/review-status-meta";
import { ReviewActionButtons } from "@/features/review-moderation/ui/review-action-buttons";
import { useReviewDetail } from "@/features/review-detail/model/use-review-detail";

interface ReviewDetailModalProps {
    reviewId: number | null;
    open: boolean;
    onClose: () => void;
}

export function ReviewDetailModal({ reviewId, open, onClose }: ReviewDetailModalProps) {
    return (
        <Dialog open={open} onOpenChange={(v) => { if (!v) onClose(); }}>
            <DialogContent className="max-h-[90vh] max-w-2xl overflow-y-auto">
                {reviewId !== null && <ModalBody reviewId={reviewId} onClose={onClose} />}
            </DialogContent>
        </Dialog>
    );
}

function ModalBody({ reviewId, onClose }: { reviewId: number; onClose: () => void }) {
    const { data, isLoading, isError, error } = useReviewDetail(reviewId);

    return (
        <>
            <DialogHeader>
                <DialogTitle>{data?.exhibitTitle ?? "리뷰 상세"}</DialogTitle>
            </DialogHeader>

            {isLoading && <p className="py-8 text-center text-body-02-regular text-text-secondary">불러오는 중...</p>}
            {isError && <p className="py-8 text-center text-body-02-regular text-red-500">불러오기 실패: {error instanceof Error ? error.message : "알 수 없는 오류"}</p>}
            {data && <Body review={data} onClose={onClose} />}
        </>
    );
}

function Body({ review, onClose }: { review: ReviewDetail; onClose: () => void }) {
    const meta = REVIEW_STATUS_META[review.status];
    return (
        <div className="flex flex-col gap-6">
            <dl className="grid grid-cols-2 gap-3 border-b border-gray-100 pb-4 sm:grid-cols-5">
                <Field label="작성자" value={review.nickname} />
                <Field label="방문일" value={review.visitDate?.slice(0, 10)} />
                <Field label="작성일" value={review.createdAt?.slice(0, 10)} />
                <Field label="스탬프 발급" value={review.stampIssued ? "발급" : "미발급"} />
                <div className="flex flex-col gap-0.5">
                    <dt className="text-body-03-regular text-text-secondary">상태</dt>
                    <dd>
                        <span className={`inline-flex rounded-full px-2.5 py-0.5 text-body-02-bold ${meta.className}`}>
                            {meta.label}
                        </span>
                    </dd>
                </div>
            </dl>

            <p className="whitespace-pre-line text-body-01-regular text-text-primary">{review.content || "-"}</p>

            {review.status === "REJECTED" && review.rejectionReason && (
                <p className="rounded-md bg-red-50 px-3 py-2 text-body-02-regular text-red-600">
                    반려 사유: {review.rejectionReason}
                </p>
            )}

            {review.imageUrls?.length > 0 ? (
                <div className="grid grid-cols-2 gap-3 sm:grid-cols-4">
                    {review.imageUrls.map((url) => (
                        // eslint-disable-next-line @next/next/no-img-element
                        <img
                            key={url}
                            src={url}
                            alt="리뷰 이미지"
                            referrerPolicy="no-referrer"
                            className="aspect-square w-full rounded-lg border border-gray-100 object-cover"
                        />
                    ))}
                </div>
            ) : (
                <p className="text-body-02-regular text-text-secondary">첨부된 이미지가 없습니다.</p>
            )}

            <div className="flex justify-end gap-2 border-t border-gray-100 pt-4">
                <button
                    type="button"
                    onClick={onClose}
                    className="rounded-md border border-gray-200 px-4 py-2 text-body-02-regular text-text-primary hover:bg-gray-50"
                >
                    닫기
                </button>
                <ReviewActionButtons review={review} onDone={onClose} />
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