"use client";

import { usePathname, useRouter, useSearchParams } from "next/navigation";
import type { Route } from "next";

const PAGE_PARAM = "page";
const DEFAULT_PAGE = 1;

export function useExhibitReportListQuery() {
    const router = useRouter();
    const pathname = usePathname();
    const searchParams = useSearchParams();

    const page = Number(searchParams.get(PAGE_PARAM)) || DEFAULT_PAGE;

    const setPage = (next: number) => {
        const params = new URLSearchParams();
        if (next !== DEFAULT_PAGE) params.set(PAGE_PARAM, String(next));
        const qs = params.toString();
        router.push((qs ? `${pathname}?${qs}` : pathname) as Route);
    };

    return { page, setPage };
}