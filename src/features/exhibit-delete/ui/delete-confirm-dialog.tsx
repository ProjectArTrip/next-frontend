"use client"

import {
    Dialog,
    DialogContent,
    DialogDescription,
    DialogFooter,
    DialogHeader,
    DialogTitle,
} from "@/shared/ui/dialog"
import { Button } from "@/shared/ui/button"
import { useDeleteExhibit } from "@/features/exhibit-list/model/use-delete-exhibit"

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
                    <DialogTitle>전시를 삭제하시겠습니까?</DialogTitle>
                    <DialogDescription>
                        &ldquo;{exhibitTitle}&rdquo; 전시가 목록에서 즉시 제거됩니다. 
                        이 작업은 다시 되돌릴 수 없습니다.
                    </DialogDescription>
                </DialogHeader>
                <DialogFooter>
                    <Button 
                        variant="outline"
                        onClick={() => onOpenChange(false)}
                        disabled={isPending}
                    >
                        취소
                    </Button>
                    <Button 
                    variant="primary"
                    onClick={handleConfirm}
                    disabled={isPending}
                    >
                        {isPending ? "삭제 중..." : "삭제"}
                    </Button>
                </DialogFooter>
            </DialogContent>
        </Dialog>

    )
}