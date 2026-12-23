"use client";

import { useState } from "react";
import type { NoticeListItem } from "@/entities/notice/model/types";
import { NoticeListSection } from "@/features/notice-list/ui/notice-list-section";
import { NoticeFormModal } from "@/features/notice-write/ui/notice-form-modal";

export function NoticeBoard() {
    const [formOpen, setFormOpen] = useState(false);
    const [editing, setEditing] = useState<NoticeListItem | null>(null);

    const openForm = (notice: NoticeListItem | null) => {
        setEditing(notice);
        setFormOpen(true);
    };

    return (
        <>
            <NoticeListSection onCreate={() => openForm(null)} onEdit={openForm} />
            <NoticeFormModal open={formOpen} notice={editing} onOpenChange={setFormOpen} />
        </>
    );
}
