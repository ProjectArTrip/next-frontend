"use client";

import { useTranslations } from "next-intl";
import { useBulkDeleteExhibits } from "@/features/exhibit-delete/model/use-bulk-delete-exhibits";
import { Button } from "@/shared/ui/button";
import { Dialog, DialogContent, DialogDescription, DialogFooter, DialogHeader, DialogTitle } from "@/shared/ui/dialog";

interface BulkDeleteConfirmDialogProps {
    exhibitIds: number[];
    open: boolean;
    onOpenChange: (open: boolean) => void;
    onSuccess: () => void;
}

export function BulkDeleteConfirmDialog({
    exhibitIds,
    open,
    onOpenChange,
    onSuccess,
}: BulkDeleteConfirmDialogProps) {
    const t = useTranslations("exhibit.delete");
    const tCommon = useTranslations("common");
    const { mutate, isPending } = useBulkDeleteExhibits();

    const handleConfirm = () => {
        mutate(exhibitIds, {
            onSuccess: () => {
                onOpenChange(false);
                onSuccess();
            },
        });
    };

    return (
        <Dialog open={open} onOpenChange={onOpenChange}>
            <DialogContent>
                <DialogHeader>
                    <DialogTitle>{t("title")}</DialogTitle>
                    <DialogDescription>
                        {t("bulkDescription", { count: exhibitIds.length })}
                    </DialogDescription>
                </DialogHeader>
                <DialogFooter>
                    <Button
                        variant="outline"
                        onClick={() => onOpenChange(false)}
                        disabled={isPending}
                    >
                        {tCommon("cancel")}
                    </Button>
                    <Button
                        variant="primary"
                        onClick={handleConfirm}
                        disabled={isPending}
                    >
                        {isPending ? tCommon("deleting") : tCommon("delete")}
                    </Button>
                </DialogFooter>
            </DialogContent>
        </Dialog>
    );
}