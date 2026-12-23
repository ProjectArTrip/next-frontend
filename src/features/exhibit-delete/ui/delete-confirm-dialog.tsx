"use client"

import { useTranslations } from "next-intl";
import {
    Dialog,
    DialogContent,
    DialogDescription,
    DialogFooter,
    DialogHeader,
    DialogTitle,
} from "@/shared/ui/dialog"
import { Button } from "@/shared/ui/button"
import { useDeleteExhibit } from "@/features/exhibit-delete/model/use-delete-exhibit"

interface DeleteConfirmDialogProps {
    exhibitId: number;
    exhibitTitle: string;
    open: boolean;
    onOpenChange: (open: boolean) => void;
}

export function DeleteConfirmDialog({
    exhibitId,
    exhibitTitle,
    open,
    onOpenChange,
}: DeleteConfirmDialogProps) {
    const t = useTranslations("exhibit.delete");
    const tCommon = useTranslations("common");
    const { mutate, isPending } = useDeleteExhibit();

    const handleConfirm = () => {
        mutate(exhibitId, {
            onSuccess: () => onOpenChange(false),
        });
    }

    return (
        <Dialog open={open} onOpenChange={onOpenChange}>
            <DialogContent>
                <DialogHeader>
                    <DialogTitle>{t("title")}</DialogTitle>
                    <DialogDescription>
                        {t("description", { title: exhibitTitle })}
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

    )
}