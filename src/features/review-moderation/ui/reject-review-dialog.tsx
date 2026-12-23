"use client";

import { useState } from "react";
import { useTranslations } from "next-intl";
import { Dialog, DialogContent, DialogDescription, DialogFooter, DialogHeader, DialogTitle } from "@/shared/ui/dialog";
import { Button } from "@/shared/ui/button";
import { useRejectReview } from "@/features/review-moderation/model/use-review-mutations";

const REJECT_REASONS = ["abusive", "spam", "irrelevant", "etc"] as const;
type RejectReason = (typeof REJECT_REASONS)[number];

interface RejectReviewDialogProps {
    reviewId: number;
    open: boolean;
    onOpenChange: (open: boolean) => void;
    onSuccess?: () => void;
}

export function RejectReviewDialog({ reviewId, open, onOpenChange, onSuccess }: RejectReviewDialogProps) {
    const t = useTranslations("review.reject");
    const tCommon = useTranslations("common");
    const [selected, setSelected] = useState<RejectReason>(REJECT_REASONS[0]);
    const [etcText, setEtcText] = useState("");
    const { mutate, isPending } = useRejectReview();

    const reason = selected === "etc" ? etcText.trim() : t(`reasons.${selected}`);
    const canSubmit = reason.length > 0 && !isPending;

    const handleConfirm = () => {
        if (!canSubmit) return;
        mutate(
            { reviewId, rejectionReason: reason },
            {
                onSuccess: () => {
                    onOpenChange(false);
                    setSelected(REJECT_REASONS[0]);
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
                    <DialogTitle>{t("title")}</DialogTitle>
                    <DialogDescription>{t("description")}</DialogDescription>
                </DialogHeader>

                <div className="flex flex-col gap-2">
                    {REJECT_REASONS.map((option) => (
                        <label key={option} className="flex items-center gap-2 text-body-01-regular text-text-primary">
                            <input
                                type="radio"
                                name="reject-reason"
                                checked={selected === option}
                                onChange={() => setSelected(option)}
                                className="h-4 w-4 accent-primary-300"
                            />
                            {t(`reasons.${option}`)}
                        </label>
                    ))}
                    {selected === "etc" && (
                        <input
                            type="text"
                            value={etcText}
                            onChange={(e) => setEtcText(e.target.value)}
                            placeholder={t("placeholder")}
                            className="mt-1 w-full rounded-md border border-gray-200 px-3 py-2 text-body-02-regular outline-none focus:border-primary-300"
                        />
                    )}
                </div>

                <DialogFooter>
                    <Button variant="outline" onClick={() => onOpenChange(false)} disabled={isPending}>{tCommon("cancel")}</Button>
                    <Button variant="primary" onClick={handleConfirm} disabled={!canSubmit}>
                        {isPending ? tCommon("processing") : tCommon("confirm")}
                    </Button>
                </DialogFooter>
            </DialogContent>
        </Dialog>
    );
}