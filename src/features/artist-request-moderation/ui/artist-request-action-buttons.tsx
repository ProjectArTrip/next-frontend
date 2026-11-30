"use client";

import { useState } from "react";
import { useTranslations } from "next-intl";
import { Button } from "@/shared/ui/button";
import { ConfirmDialog } from "@/shared/ui/confirm-dialog";
import { getApiErrorMessage } from "@/shared/api/error-message";
import { useApproveArtistRequest } from "@/features/artist-request-moderation/model/use-artist-request-mutations";
import { RejectArtistRequestDialog } from "@/features/artist-request-moderation/ui/reject-artist-request-dialog";

interface ArtistRequestActionButtonsProps {
    requestId: number;
}

export function ArtistRequestActionButtons({ requestId }: ArtistRequestActionButtonsProps) {
    const t = useTranslations("artistRequest.actions");
    const [approveOpen, setApproveOpen] = useState(false);
    const [rejectOpen, setRejectOpen] = useState(false);
    const { mutate: approve, isPending, error } = useApproveArtistRequest();

    const approveError = error ? (getApiErrorMessage(error) ?? t("approveFailed")) : null;

    return (
        <div className="flex flex-col gap-1">
            <div className="flex gap-2">
                <Button size="sm" onClick={() => setApproveOpen(true)} disabled={isPending}>
                    {t("approve")}
                </Button>
                <Button size="sm" variant="outline" onClick={() => setRejectOpen(true)} disabled={isPending}>
                    {t("reject")}
                </Button>
            </div>
            {approveError && <p className="text-body-03-regular text-red-500">{approveError}</p>}

            <ConfirmDialog
                open={approveOpen}
                title={t("approveConfirmTitle")}
                confirmLabel={t("approve")}
                cancelLabel={t("cancel")}
                onConfirm={() => {
                    setApproveOpen(false);
                    approve(requestId);
                }}
                onCancel={() => setApproveOpen(false)}
            />
            <RejectArtistRequestDialog requestId={requestId} open={rejectOpen} onOpenChange={setRejectOpen} />
        </div>
    );
}