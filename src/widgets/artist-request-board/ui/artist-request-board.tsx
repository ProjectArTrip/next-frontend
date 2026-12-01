"use client";

import { useTranslations } from "next-intl";
import { ARTIST_REQUEST_STATUSES } from "@/entities/artist-request/model/types";
import { useArtistRequestStatus } from "@/features/artist-request-list/model/use-artist-request-status";
import { ArtistRequestList } from "@/features/artist-request-list/ui/artist-request-list";
import { ArtistRequestActionButtons } from "@/features/artist-request-moderation/ui/artist-request-action-buttons";
import { FilterDropdown } from "@/shared/ui/filter-dropdown";

export function ArtistRequestBoard() {
    const t = useTranslations("artistRequest");
    const { status, setStatus } = useArtistRequestStatus();

    const statusOptions = [
        { value: undefined, label: t("list.allStatuses") },
        ...ARTIST_REQUEST_STATUSES.map((value) => ({ value, label: t(`status.${value}`) })),
    ];

    return (
        <div className="flex flex-col gap-6">
            <FilterDropdown
                placeholder={t("list.statusFilter")}
                options={statusOptions}
                value={status}
                onChange={setStatus}
            />
            <ArtistRequestList
                status={status}
                renderActions={(request) => <ArtistRequestActionButtons requestId={request.id} />}
            />
        </div>
    );
}