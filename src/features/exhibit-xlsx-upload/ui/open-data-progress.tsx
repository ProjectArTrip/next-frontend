"use client";

import { useId } from "react";
import { ChevronRight } from "lucide-react";
import { useTranslations } from "next-intl";
import { cn } from "@/shared/lib/cn";

const GAUGE_STEPS = 20;

interface OpenDataProgressProps {
    checked: number;
    total: number;
}

export function OpenDataProgress({ checked, total }: OpenDataProgressProps) {
    const t = useTranslations("exhibitImport.openData");
    const labelId = useId();
    const started = total > 0;
    const percent = started ? Math.floor((checked / total) * 100) : 0;
    const filledSteps = Math.floor((percent * GAUGE_STEPS) / 100);

    return (
        <div className="absolute left-1/2 top-1/2 flex w-full max-w-md -translate-x-1/2 -translate-y-1/2 flex-col items-center gap-4 rounded-2xl border border-gray-50 bg-gray-0 p-6 shadow-lg">
            <p id={labelId} className="text-headline font-bold text-text-primary">
                {t("fetching", { percent })}
            </p>
            {/* 첫 응답 전에는 전체 건수를 몰라 진행률 값을 비워 둔다 */}
            <div
                role="progressbar"
                aria-labelledby={labelId}
                aria-valuenow={started ? percent : undefined}
                className="flex"
            >
                {Array.from({ length: GAUGE_STEPS }).map((_, i) => (
                    <ChevronRight
                        key={i}
                        strokeWidth={3}
                        className={cn(
                            "-mx-1 h-6 w-6 text-gray-100",
                            i < filledSteps && "text-primary-300",
                            i === filledSteps && "animate-pulse text-primary-200 motion-reduce:animate-none",
                        )}
                    />
                ))}
            </div>
            {started && (
                <p className="text-body-01-regular text-text-secondary">{t("progress", { total, checked })}</p>
            )}
        </div>
    );
}
