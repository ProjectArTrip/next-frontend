"use client";

import { useState } from "react";
import type { ExhibitListItem } from "@/entities/exhibit/model/types";
import { BulkDeleteConfirmDialog } from "@/features/exhibit-delete/ui/bulk-delete-confirm-dialog";
import { ExhibitDetailModal } from "@/features/exhibit-detail/ui/exhibit-detail-modal";
import { ExhibitListSection } from "@/features/exhibit-list/ui/exhibit-list-section";
import { ExhibitRowActions } from "@/widgets/exhibit-board/ui/exhibit-row-actions";

const renderActions = (exhibit: ExhibitListItem) => <ExhibitRowActions exhibit={exhibit} />;

export function ExhibitBoard() {
    const [detailId, setDetailId] = useState<number | null>(null);

    return (
        <>
            <ExhibitListSection
                onTitleClick={setDetailId}
                renderActions={renderActions}
                renderBulkDeleteDialog={(props) => <BulkDeleteConfirmDialog {...props} />}
            />
            <ExhibitDetailModal
                exhibitId={detailId}
                open={detailId !== null}
                onClose={() => setDetailId(null)}
            />
        </>
    );
}
