"use client";

import { useId } from "react";
import { useTranslations } from "next-intl";

const SHEEN_CLASS =
    "absolute inset-0 animate-progress-sheen bg-linear-to-r from-transparent via-white/50 to-transparent motion-reduce:animate-none";

interface OpenDataProgressProps {
    checked: number;
    total: number;
}

export function OpenDataProgress({ checked, total }: OpenDataProgressProps) {
    const t = useTranslations("exhibitImport.openData");
    const labelId = useId();
    const started = total > 0;
    const percent = started ? Math.min(100, Math.floor((checked / total) * 100)) : 0;

    return (
        <div className="absolute left-1/2 top-1/2 flex w-full max-w-md -translate-x-1/2 -translate-y-1/2 flex-col items-center gap-4 rounded-2xl border border-gray-50 bg-gray-0 p-6 shadow-lg">
            <p id={labelId} className="text-headline font-bold text-text-primary">
                {t("fetching")}
            </p>
            <div className="flex w-full items-center gap-3">
                <div
                    role="progressbar"
                    aria-labelledby={labelId}
                    aria-valuenow={started ? percent : undefined}
                    className="h-2.5 flex-1 overflow-hidden rounded-full bg-gray-50"
                >
                    {started ? (
                        <div
                            className="relative h-full overflow-hidden rounded-full bg-primary-300 transition-[width] duration-500 ease-out motion-reduce:transition-none"
                            style={{ width: `${percent}%` }}
                        >
                            <span aria-hidden className={SHEEN_CLASS} />
                        </div>
                    ) : (
                        <div className="relative h-full overflow-hidden bg-primary-100">
                            <span aria-hidden className={SHEEN_CLASS} />
                        </div>
                    )}
                </div>
                {started && (
                    <span className="w-11 text-right text-body-01-bold tabular-nums text-text-primary">
                        {percent}%
                    </span>
                )}
            </div>
            {started && (
                <p className="text-body-01-regular text-text-secondary">{t("progress", { total, checked })}</p>
            )}
        </div>
    );
}
