"use client";

import { useState } from "react";
import type { ReviewListItem } from "@/entities/review/model/types";
import { ReviewDetailModal } from "@/features/review-detail/ui/review-detail-modal";
import { ReviewListSection } from "@/features/review-list/ui/review-list-section";
import { ReviewActionButtons } from "@/features/review-moderation/ui/review-action-buttons";

// 컴포넌트 안에 두면 렌더마다 표의 컬럼이 새로 만들어져 열려 있던 반려 창이 닫힌다
const renderRowActions = (review: ReviewListItem) => <ReviewActionButtons review={review} />;

export function ReviewBoard() {
    const [detailId, setDetailId] = useState<number | null>(null);

    return (
        <>
            <ReviewListSection onView={setDetailId} renderActions={renderRowActions} />
            <ReviewDetailModal
                reviewId={detailId}
                open={detailId !== null}
                onClose={() => setDetailId(null)}
                renderActions={(review, onDone) => <ReviewActionButtons review={review} onDone={onDone} />}
            />
        </>
    );
}
