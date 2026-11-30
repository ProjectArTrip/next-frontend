"use client";

import { useState } from "react";
import { Dialog, DialogContent, DialogFooter, DialogHeader, DialogTitle } from "@/shared/ui/dialog";
import { Button } from "@/shared/ui/button";
import { ConfirmDialog } from "@/shared/ui/confirm-dialog";
import { useCreateNotice, useUpdateNotice, useDeleteNotice } from "@/features/notice-write/model/use-notice-mutations";
import type { NoticeListItem } from "@/entities/notice/model/types";

interface NoticeFormModalProps {
    open: boolean;
    notice: NoticeListItem | null;
    onOpenChange: (open: boolean) => void;
}

export function NoticeFormModal({ open, notice, onOpenChange }: NoticeFormModalProps) {
    const isEdit = notice !== null;
    const [title, setTitle] = useState("");
    const [content, setContent] = useState("");
    const [deleteOpen, setDeleteOpen] = useState(false);

    const create = useCreateNotice();
    const update = useUpdateNotice();
    const remove = useDeleteNotice();
    const isPending = create.isPending || update.isPending;

    const [wasOpen, setWasOpen] = useState(open);
    if (open !== wasOpen) {
        setWasOpen(open);
        if (open) {
            setTitle(notice?.title ?? "");
            setContent(notice?.content ?? "");
        }
    }

    const canSubmit = title.trim().length > 0 && content.trim().length > 0 && !isPending;

    const handleSubmit = () => {
        if (!canSubmit) return;
        const draft = { title: title.trim(), content: content.trim() };
        if (isEdit) {
            update.mutate({ noticeId: notice!.noticeId, draft }, { onSuccess: () => onOpenChange(false) });
        } else {
            create.mutate(draft, { onSuccess: () => onOpenChange(false) });
        }
    };

    const handleDelete = () => {
        if (!notice) return;
        remove.mutate(notice.noticeId, {
            onSuccess: () => {
                setDeleteOpen(false);
                onOpenChange(false);
            },
        });
    };

    return (
        <Dialog open={open} onOpenChange={onOpenChange}>
            <DialogContent className="max-w-2xl">
                <DialogHeader>
                    <DialogTitle>{isEdit ? "공지 수정" : "공지 작성"}</DialogTitle>
                </DialogHeader>

                <div className="flex flex-col gap-4">
                    <div className="flex flex-col gap-1.5">
                        <label className="text-body-01-bold text-text-primary">제목</label>
                        <input
                            value={title}
                            onChange={(e) => setTitle(e.target.value)}
                            placeholder="제목을 입력하세요."
                            className="w-full rounded-md border border-gray-200 px-3 py-2 text-body-01-regular outline-none focus:border-primary-300"
                        />
                    </div>
                    <div className="flex flex-col gap-1.5">
                        <label className="text-body-01-bold text-text-primary">내용</label>
                        <textarea
                            value={content}
                            onChange={(e) => setContent(e.target.value)}
                            placeholder="내용을 입력하세요."
                            rows={12}
                            className="w-full resize-none rounded-md border border-gray-200 px-3 py-2 text-body-01-regular outline-none focus:border-primary-300"
                        />
                    </div>
                </div>

                <DialogFooter className="justify-between">
                    {isEdit ? (
                        <Button variant="outline" onClick={() => setDeleteOpen(true)} disabled={remove.isPending}>
                            삭제
                        </Button>
                    ) : <span />}
                    <Button variant="primary" className="text-white" onClick={handleSubmit} disabled={!canSubmit}>
                        {isPending ? "처리 중..." : isEdit ? "수정하기" : "등록하기"}
                    </Button>
                </DialogFooter>

                <ConfirmDialog
                    open={deleteOpen}
                    title="공지를 삭제하시겠습니까?"
                    description="삭제된 공지는 복구할 수 없습니다."
                    confirmVariant="danger"
                    onConfirm={handleDelete}
                    onCancel={() => setDeleteOpen(false)}
                />
            </DialogContent>
        </Dialog>
    );
}