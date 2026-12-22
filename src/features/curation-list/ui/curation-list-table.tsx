"use client";

import Link from "next/link";
import { useTranslations } from "next-intl";
import type { CurationListItem } from "@/entities/curation/model/types";
import { CURATION_STATUS_META, curationStatusKey } from "@/features/curation-list/lib/curation-status-meta";
import { Button } from "@/shared/ui/button";

interface CurationListTableProps {
    curations: CurationListItem[];
    selectedIds: Set<number>;
    allSelected: boolean;
    onToggle: (id: number) => void;
    onToggleAll: () => void;
    onDelete: (curation: CurationListItem) => void;
}

const formatDate = (v: string | null) => v?.slice(0, 10) ?? "-";
const formatPeriod = (from: string | null, to: string | null) =>
    !from && !to ? "-" : `${formatDate(from)} ~ ${formatDate(to)}`;

export function CurationListTable({
    curations, selectedIds, allSelected, onToggle, onToggleAll, onDelete,
}: CurationListTableProps) {
    const t = useTranslations("curation.list.columns");
    const tCommon = useTranslations("common");

    return (
        <table className="w-full border-collapse">
            <thead>
                <tr className="border-b border-gray-100 text-body-02-regular text-text-secondary">
                    <th className="w-12 px-4 py-3 text-center font-medium">
                        <input type="checkbox" checked={allSelected} onChange={onToggleAll}
                            className="h-4 w-4 cursor-pointer accent-text-primary" />
                    </th>
                    <th className="px-4 py-3 text-left font-medium">{t("title")}</th>
                    <th className="w-28 px-4 py-3 text-center font-medium">{t("exhibitCount")}</th>
                    <th className="w-32 px-4 py-3 text-center font-medium">{t("createdAt")}</th>
                    <th className="w-56 px-4 py-3 text-center font-medium">{t("period")}</th>
                    <th className="w-20 px-4 py-3 text-center font-medium">{t("status")}</th>
                    <th className="w-28 px-4 py-3 text-center font-medium">{t("actions")}</th>
                </tr>
            </thead>
            <tbody>
                {curations.map((c) => {
                    const meta = CURATION_STATUS_META[curationStatusKey(c.active)];
                    return (
                        <tr key={c.curationId} className="border-b border-gray-50 text-body-01-regular text-text-primary">
                            <td className="px-4 py-4 text-center">
                                <input type="checkbox" checked={selectedIds.has(c.curationId)}
                                    onChange={() => onToggle(c.curationId)}
                                    className="h-4 w-4 cursor-pointer accent-text-primary" />
                            </td>
                            <td className="truncate px-4 py-4">
                                <Link
                                    href={`/admin/curations/${c.curationId}`}
                                    prefetch={false}
                                    className="block truncate text-left hover:text-primary-300 hover:underline"
                                >
                                    {c.title}
                                </Link>
                            </td>
                            <td className="px-4 py-4 text-center">{c.exhibitCount}</td>
                            <td className="px-4 py-4 text-center">{formatDate(c.createdAt)}</td>
                            <td className="px-4 py-4 text-center">{formatPeriod(c.visibleFrom, c.visibleTo)}</td>
                            <td className="px-4 py-4 text-center">
                                <span className={`inline-flex rounded-full px-3 py-1 text-body-02-bold ${meta.className}`}>
                                    {meta.label}
                                </span>
                            </td>
                            <td className="px-4 py-4 text-center">
                                <Button size="sm" variant="outline" onClick={() => onDelete(c)}>
                                    {tCommon("delete")}
                                </Button>
                            </td>
                        </tr>
                    );
                })}
            </tbody>
        </table>
    );
}