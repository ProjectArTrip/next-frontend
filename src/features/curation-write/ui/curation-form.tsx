
"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { useTranslations } from "next-intl";
import { useCreateCuration, useUpdateCuration } from "@/features/curation-write/model/use-curation-mutations";
import { REFRESH_CYCLES, SORT_TYPES } from "@/features/curation-write/lib/curation-form-options";
import { ExhibitPicker, type SelectedExhibit } from "@/features/curation-write/ui/exhibit-picker";
import { Button } from "@/shared/ui/button";
import { FilterDropdown } from "@/shared/ui/filter-dropdown";
import type { CurationDetail, RefreshCycle, SortType } from "@/entities/curation/model/types";

const INPUT_CLASS = "w-full rounded-md border border-gray-200 px-3 py-2 text-body-01-regular outline-none focus:border-primary-300";

interface CurationFormProps {
    initial?: CurationDetail;
}

export function CurationForm({ initial }: CurationFormProps) {
    const t = useTranslations("curation.form");
    const tCommon = useTranslations("common");
    const router = useRouter();
    const isEdit = initial !== undefined;
    const create = useCreateCuration();
    const update = useUpdateCuration();

    const [title, setTitle] = useState(initial?.title ?? "");
    const [refreshCycle, setRefreshCycle] = useState<RefreshCycle>(initial?.refreshCycle ?? "MONTHLY");
    const [sortType, setSortType] = useState<SortType>(initial?.sortType ?? "NONE");
    const [visibleFrom, setVisibleFrom] = useState(initial?.visibleFrom ?? "");
    const [visibleTo, setVisibleTo] = useState(initial?.visibleTo ?? "");
    const [active, setActive] = useState(initial?.active ?? true);
    const [exhibits, setExhibits] = useState<SelectedExhibit[]>(
        initial?.exhibits.map((e) => ({ exhibitId: e.exhibitId, title: e.title })) ?? [],
    );

    const isPending = create.isPending || update.isPending;
    const canSubmit =
        title.trim().length > 0 && visibleFrom !== "" && visibleTo !== "" && exhibits.length > 0 && !isPending;

    const refreshCycleOptions = REFRESH_CYCLES.map((value) => ({ value, label: t(`refreshCycles.${value}`) }));
    const sortTypeOptions = SORT_TYPES.map((value) => ({ value, label: t(`sortTypes.${value}`) }));

    const handleSubmit = () => {
        if (!canSubmit) return;
        const draft = {
            title: title.trim(),
            refreshCycle,
            visibleFrom,
            visibleTo,
            active,
            sortType,
            exhibitIds: exhibits.map((e) => e.exhibitId),
        };
        const onSuccess = () => router.push("/admin/curations");
        if (initial) {
            update.mutate({ curationId: initial.curationId, draft }, { onSuccess });
        } else {
            create.mutate(draft, { onSuccess });
        }
    };

    return (
        <div className="grid grid-cols-1 gap-8 lg:grid-cols-2">
            <div className="flex flex-col gap-5">
                <Field label={t("active")}>
                    <div className="flex items-center gap-2">
                        <button
                            type="button"
                            role="switch"
                            aria-checked={active}
                            onClick={() => setActive(!active)}
                            className={`relative inline-flex h-6 w-11 shrink-0 items-center rounded-full transition-colors ${active ? "bg-primary-300" : "bg-gray-200"}`}
                        >
                            <span className={`inline-block h-5 w-5 transform rounded-full bg-white shadow transition-transform ${active ? "translate-x-[22px]" : "translate-x-[2px]"}`} />
                        </button>
                        <span className="text-body-02-regular text-text-secondary">{active ? t("activeOn") : t("activeOff")}</span>
                    </div>
                </Field>
                <Field label={t("title")}>
                    <input value={title} onChange={(e) => setTitle(e.target.value)} placeholder={t("titlePlaceholder")} className={INPUT_CLASS} />
                </Field>

                <div className="grid grid-cols-2 gap-3">
                    <Field label={t("refreshCycle")}>
                        <FilterDropdown
                            placeholder={t("refreshCycle")}
                            options={refreshCycleOptions}
                            value={refreshCycle}
                            onChange={(v) => { if (v) setRefreshCycle(v); }}
                            className="w-full"
                        />
                    </Field>
                    <Field label={t("sortType")}>
                        <FilterDropdown
                            placeholder={t("sortType")}
                            options={sortTypeOptions}
                            value={sortType}
                            onChange={(v) => { if (v) setSortType(v); }}
                            className="w-full"
                        />
                    </Field>
                </div>

                <div className="grid grid-cols-2 gap-3">
                    <Field label={t("visibleFrom")}>
                        <input type="date" value={visibleFrom} onChange={(e) => setVisibleFrom(e.target.value)} className={INPUT_CLASS} />
                    </Field>
                    <Field label={t("visibleTo")}>
                        <input type="date" value={visibleTo} onChange={(e) => setVisibleTo(e.target.value)} className={INPUT_CLASS} />
                    </Field>
                </div>

            </div>

            <div className="flex flex-col gap-2">
                <span className="text-body-01-bold text-text-primary">{t("exhibits")}</span>
                <ExhibitPicker selected={exhibits} onChange={setExhibits} />
            </div>

            <div className="col-span-full flex justify-end gap-2 border-t border-gray-100 pt-4">
                <Button variant="outline" onClick={() => router.push("/admin/curations")} disabled={isPending}>
                    {tCommon("cancel")}
                </Button>
                <Button variant="primary" className="text-white" onClick={handleSubmit} disabled={!canSubmit}>
                    {isPending ? tCommon("processing") : isEdit ? tCommon("edit") : tCommon("register")}
                </Button>
            </div>
        </div>
    );
}

function Field({ label, children }: { label: string; children: React.ReactNode }) {
    return (
        <div className="flex flex-col gap-1.5">
            <label className="text-body-02-bold text-text-primary">{label}</label>
            {children}
        </div>
    );
}