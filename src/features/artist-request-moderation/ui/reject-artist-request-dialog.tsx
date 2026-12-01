"use client";

import { useState } from "react";
import { useTranslations } from "next-intl";
import { Dialog, DialogContent, DialogDescription, DialogFooter, DialogHeader, DialogTitle } from "@/shared/ui/dialog";
import { Button } from "@/shared/ui/button";
import { getApiErrorMessage } from "@/shared/api/error-message";
import { useRejectArtistRequest } from "@/features/artist-request-moderation/model/use-artist-request-mutations";

interface RejectArtistRequestDialogProps {
    requestId: number;
    open: boolean;
    onOpenChange: (open: boolean) => void;
}

export function RejectArtistRequestDialog({ requestId, open, onOpenChange }: RejectArtistRequestDialogProps) {
    const t = useTranslations("artistRequest.reject");
    const [reason, setReason] = useState("");
    const { mutate, isPending, error, reset } = useRejectArtistRequest();

    const trimmedReason = reason.trim();
    const canSubmit = trimmedReason.length > 0 && !isPending;
    const errorMessage = error ? (getApiErrorMessage(error) ?? t("failed")) : null;

    const handleOpenChange = (next: boolean) => {
        if (!next) {
            setReason("");
            reset();
        }
        onOpenChange(next);
    };

    const handleConfirm = () => {
        if (!canSubmit) return;
        mutate({ requestId, reason: trimmedReason }, { onSuccess: () => handleOpenChange(false) });
    };

    return (
        <Dialog open={open} onOpenChange={handleOpenChange}>
            <DialogContent>
                <DialogHeader>
                    <DialogTitle>{t("title")}</DialogTitle>
                    <DialogDescription>{t("description")}</DialogDescription>
                </DialogHeader>

                <textarea
                    value={reason}
                    onChange={(e) => setReason(e.target.value)}
                    placeholder={t("placeholder")}
                    rows={4}
                    className="w-full rounded-md border border-gray-200 px-3 py-2 text-body-02-regular outline-none focus:border-primary-300"
                />
                {errorMessage && <p className="text-body-03-regular text-red-500">{errorMessage}</p>}

                <DialogFooter>
                    <Button variant="outline" onClick={() => handleOpenChange(false)} disabled={isPending}>
                        {t("cancel")}
                    </Button>
                    <Button variant="primary" onClick={handleConfirm} disabled={!canSubmit}>
                        {isPending ? t("pending") : t("confirm")}
                    </Button>
                </DialogFooter>
            </DialogContent>
        </Dialog>
    );
}