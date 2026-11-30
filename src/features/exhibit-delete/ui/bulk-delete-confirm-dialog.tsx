"use client";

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
                    <DialogTitle>전시를 삭제하시겠습니까?</DialogTitle>
                    <DialogDescription>
                        선택한 {exhibitIds.length}개의 전시가 목록에서 즉시 제거됩니다.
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
    );
}