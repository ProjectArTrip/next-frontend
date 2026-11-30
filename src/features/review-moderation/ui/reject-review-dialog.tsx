"use client";

import { useState } from "react";
import { Dialog, DialogContent, DialogDescription, DialogFooter, DialogHeader, DialogTitle } from "@/shared/ui/dialog";
import { Button } from "@/shared/ui/button";
import { useRejectReview } from "@/features/review-moderation/model/use-review-mutations";

const PRESET_REASONS = ["욕설/부적절한 표현", "스팸/광고성 내용", "주제와 무관한 내용"];
const ETC = "기타";

interface RejectReviewDialogProps {
    reviewId: number;
    open: boolean;
    onOpenChange: (open: boolean) => void;
    onSuccess?: () => void;
}

export function RejectReviewDialog({ reviewId, open, onOpenChange, onSuccess }: RejectReviewDialogProps) {
    const [selected, setSelected] = useState(PRESET_REASONS[0]);
    const [etcText, setEtcText] = useState("");
    const { mutate, isPending } = useRejectReview();

    const reason = selected === ETC ? etcText.trim() : selected;
    const canSubmit = reason.length > 0 && !isPending;

    const handleConfirm = () => {
        if (!canSubmit) return;
        mutate(
            { reviewId, rejectionReason: reason },
            {
                onSuccess: () => {
                    onOpenChange(false);
                    setSelected(PRESET_REASONS[0]);
                    setEtcText("");
                    onSuccess?.();
                },
            },
        );
    };

    return (
        <Dialog open={open} onOpenChange={onOpenChange}>
            <DialogContent>
                <DialogHeader>
                    <DialogTitle>리뷰를 반려하시겠습니까?</DialogTitle>
                    <DialogDescription>반려 사유를 입력해 주세요.</DialogDescription>
                </DialogHeader>

                <div className="flex flex-col gap-2">
                    {[...PRESET_REASONS, ETC].map((option) => (
                        <label key={option} className="flex items-center gap-2 text-body-01-regular text-text-primary">
                            <input
                                type="radio"
                                name="reject-reason"
                                checked={selected === option}
                                onChange={() => setSelected(option)}
                                className="h-4 w-4 accent-primary-300"
                            />
                            {option}
                        </label>
                    ))}
                    {selected === ETC && (
                        <input
                            type="text"
                            value={etcText}
                            onChange={(e) => setEtcText(e.target.value)}
                            placeholder="반려 사유를 입력하세요."
                            className="mt-1 w-full rounded-md border border-gray-200 px-3 py-2 text-body-02-regular outline-none focus:border-primary-300"
                        />
                    )}
                </div>

                <DialogFooter>
                    <Button variant="outline" onClick={() => onOpenChange(false)} disabled={isPending}>취소</Button>
                    <Button variant="primary" onClick={handleConfirm} disabled={!canSubmit}>
                        {isPending ? "처리 중..." : "확인"}
                    </Button>
                </DialogFooter>
            </DialogContent>
        </Dialog>
    );
}