"use client";

import { useState } from "react";
import Link from "next/link";
import type { ExhibitListItem } from "@/entities/exhibit/model/types";
import { DeleteConfirmDialog } from "@/features/exhibit-delete/ui/delete-confirm-dialog";
import { usePathname, useSearchParams } from "next/navigation";
import { Button } from "@/shared/ui/button";

interface ExhibitActionsCellProps {
    exhibit: ExhibitListItem;
}

export function ExhibitActionsCell({ exhibit }: ExhibitActionsCellProps) {
    const [deleteOpen, setDeleteOpen] = useState(false);
    const pathname = usePathname();
    const searchParams = useSearchParams();
    const qs = searchParams.toString();
    const returnUrl = encodeURIComponent(qs ? `${pathname}?${qs}` : pathname);
    return (
        <div className="flex justify-center gap-1.5">
            <Button asChild size="sm" variant="outline">
                <Link href={`/admin/exhibits/${exhibit.exhibitId}/edit?returnUrl=${returnUrl}`}>수정</Link>
            </Button>
            <Button size="sm" variant="outline" onClick={() => setDeleteOpen(true)}>
                삭제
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