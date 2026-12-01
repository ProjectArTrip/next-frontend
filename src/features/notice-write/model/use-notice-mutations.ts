"use client";

import { useMutation, useQueryClient } from "@tanstack/react-query";
import { createNotice } from "@/entities/notice/api/create-notice";
import { updateNotice } from "@/entities/notice/api/update-notice";
import { deleteNotice } from "@/entities/notice/api/delete-notice";
import type { NoticeDraft } from "@/entities/notice/model/types";

export function useCreateNotice() {
    const qc = useQueryClient();
    return useMutation({
        mutationFn: (draft: NoticeDraft) => createNotice(draft),
        onSuccess: () => qc.invalidateQueries({ queryKey: ["notices"] }),
    });
}

export function useUpdateNotice() {
    const qc = useQueryClient();
    return useMutation({
        mutationFn: (vars: { noticeId: number; draft: NoticeDraft }) => updateNotice(vars.noticeId, vars.draft),
        onSuccess: () => qc.invalidateQueries({ queryKey: ["notices"] }),
    });
}

export function useDeleteNotice() {
    const qc = useQueryClient();
    return useMutation({
        mutationFn: (noticeId: number) => deleteNotice(noticeId),
        onSuccess: () => qc.invalidateQueries({ queryKey: ["notices"] }),
    });
}