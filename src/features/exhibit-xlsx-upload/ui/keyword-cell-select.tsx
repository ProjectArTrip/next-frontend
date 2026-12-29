"use client";

import * as Popover from "@radix-ui/react-popover";
import { Check, ChevronDown } from "lucide-react";
import { useTranslations } from "next-intl";
import type { KeyboardEvent } from "react";
import {
    joinKeywordNames,
    splitKeywordNames,
} from "@/features/exhibit-xlsx-upload/lib/separate-unknown-keywords";
import { cn } from "@/shared/lib/cn";

interface KeywordCellSelectProps {
    label: string;
    options: string[];
    value: string | null;
    onChange: (value: string | null) => void;
    message?: string;
    cellId: string;
    onKeyDown: (event: KeyboardEvent<HTMLButtonElement>) => void;
}

export function KeywordCellSelect({
    label,
    options,
    value,
    onChange,
    message,
    cellId,
    onKeyDown,
}: KeywordCellSelectProps) {
    const t = useTranslations("exhibitImport");
    const selected = splitKeywordNames(value);
    const [first, ...rest] = selected;
    const summary = rest.length > 0 ? t("keywordSummary", { name: first, count: rest.length }) : first;

    const toggle = (option: string) => {
        const next = selected.includes(option) ? selected.filter((name) => name !== option) : [...selected, option];
        onChange(joinKeywordNames(options.filter((name) => next.includes(name))));
    };

    return (
        <Popover.Root>
            <Popover.Trigger
                data-cell={cellId}
                onKeyDown={onKeyDown}
                title={message}
                className={cn(
                    "flex w-full items-center justify-between gap-1 rounded border bg-white px-2 py-1 text-left text-text-primary",
                    message ? "border-sub-red" : summary ? "border-transparent" : "border-gray-100",
                )}
            >
                <span className={cn("truncate", !summary && "text-sub-red")}>{summary ?? t("emptyCell")}</span>
                <ChevronDown aria-hidden className="h-3.5 w-3.5 shrink-0 text-text-tertiary" />
            </Popover.Trigger>
            <Popover.Portal>
                <Popover.Content
                    align="start"
                    sideOffset={4}
                    collisionPadding={8}
                    aria-label={label}
                    className="z-50 max-h-60 min-w-40 overflow-y-auto menu-surface p-1 text-body-03-regular text-text-primary"
                >
                    <ul>
                        {options.map((option) => {
                            const isSelected = selected.includes(option);
                            return (
                                <li key={option}>
                                    <button
                                        type="button"
                                        aria-pressed={isSelected}
                                        onClick={() => toggle(option)}
                                        className={cn(
                                            "flex w-full items-center justify-between gap-2 rounded-md px-3 py-2 text-left hover:bg-gray-50",
                                            isSelected ? "font-medium text-text-primary" : "text-text-secondary",
                                        )}
                                    >
                                        <span>{option}</span>
                                        {isSelected && <Check aria-hidden className="h-4 w-4 shrink-0" />}
                                    </button>
                                </li>
                            );
                        })}
                    </ul>
                </Popover.Content>
            </Popover.Portal>
        </Popover.Root>
    );
}
