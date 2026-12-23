"use client";

import { useState } from "react";
import Link from "next/link";
import { useTranslations } from "next-intl";
import type { ExhibitListItem } from "@/entities/exhibit/model/types";
import { DeleteConfirmDialog } from "@/features/exhibit-delete/ui/delete-confirm-dialog";
import { usePathname, useSearchParams } from "next/navigation";
import { Button } from "@/shared/ui/button";

interface ExhibitRowActionsProps {
    exhibit: ExhibitListItem;
}

export function ExhibitRowActions({ exhibit }: ExhibitRowActionsProps) {
    const t = useTranslations("common");
    const [deleteOpen, setDeleteOpen] = useState(false);
    const pathname = usePathname();
    const searchParams = useSearchParams();
    const qs = searchParams.toString();
    const returnUrl = encodeURIComponent(qs ? `${pathname}?${qs}` : pathname);
    return (
        <div className="flex justify-center gap-1.5">
            <Button asChild size="sm" variant="outline">
                <Link href={`/admin/exhibits/${exhibit.exhibitId}/edit?returnUrl=${returnUrl}`}>{t("edit")}</Link>
            </Button>
            <Button size="sm" variant="outline" onClick={() => setDeleteOpen(true)}>
                {t("delete")}
            </Button>

            <DeleteConfirmDialog
                exhibitId={exhibit.exhibitId}
                exhibitTitle={exhibit.title}
                open={deleteOpen}
                onOpenChange={setDeleteOpen}
            />
        </div>
    );
}