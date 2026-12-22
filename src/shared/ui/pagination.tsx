"use client";

import { ChevronLeft, ChevronRight } from "lucide-react";
import { useTranslations } from "next-intl";
import { cn } from "@/shared/lib/cn"

interface PaginationProps {
    currentPage: number;
    totalPages: number;
    onPageChange: (page: number) => void;
}

const VISIBLE_PAGES = 5;

export function Pagination({
    currentPage,
    totalPages,
    onPageChange,
}: PaginationProps) {
    const t = useTranslations("common");
    if (totalPages <= 1) return null;

    const pageNumbers = buildPageNumbers(currentPage, totalPages)
    const canPrev = currentPage > 1;
    const canNext = currentPage < totalPages;

    return (
        <nav className="flex items-center justify-center gap-1 py-4">
            <PageButton
                onClick={() => onPageChange(currentPage - 1)}
                disabled={!canPrev}
                aria-label={t("previousPage")}>
                    <ChevronLeft className="h-4 w-4" />
            </PageButton>
            {pageNumbers.map((num) => (
                <PageButton 
                key={num}
                onClick={() => onPageChange(num)}
                active={num === currentPage}
                aria-label={t("pageNumber", { page: num })}
                aria-current={num === currentPage ? "page" : undefined}>
                    {num}
                </PageButton>
            ))}

            <PageButton
            onClick={() => onPageChange(currentPage + 1)}
            disabled={!canNext}
            aria-label={t("nextPage")}>
                <ChevronRight className="h-4 w-4" />
            </PageButton>
        </nav>
    )
}

interface PageButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
    active?: boolean;
}

function PageButton({ active, className, ...props }: PageButtonProps) {
    return (
        <button
            type="button"
            className={cn(
                "flex h-9 min-w-9 items-center justify-center rounded-lg px-3 text-body-02-regular transition",
                "disabled:cursor-not-allowed disabled:opacity-40",
                active ? "bg-primary-300 text-white" : "text-text-secondary hover:bg-gray-50",
                className,
            )}
            {...props}
        />
    )
}

function buildPageNumbers(current: number, total: number): number[] {
    const half = Math.floor(VISIBLE_PAGES / 2);
    let start = Math.max(1, current - half);
    const end = Math.min(total, start + VISIBLE_PAGES - 1);
    start = Math.max(1, end - VISIBLE_PAGES + 1);

    return Array.from({ length: end - start + 1 }, (_, i) => start + i);
}