"use client";

import { useState } from "react";
import type { BannerListItem } from "@/entities/banner/model/types";
import { BannerListSection } from "@/features/banner-list/ui/banner-list-section";
import { BannerFormModal } from "@/features/banner-write/ui/banner-form-modal";

export function BannerBoard() {
    const [formOpen, setFormOpen] = useState(false);
    const [editing, setEditing] = useState<BannerListItem | null>(null);

    const openForm = (banner: BannerListItem | null) => {
        setEditing(banner);
        setFormOpen(true);
    };

    return (
        <>
            <BannerListSection onCreate={() => openForm(null)} onEdit={openForm} />
            <BannerFormModal open={formOpen} banner={editing} onOpenChange={setFormOpen} />
        </>
    );
}