"use client";

import { usePathname, useRouter, useSearchParams } from "next/navigation";
import type { Route } from "next";
import { z } from "zod";

const PAGE_PARAM = "page";
const DEFAULT_PAGE = 1;

const pageSchema = z.coerce.number().int().min(DEFAULT_PAGE).catch(DEFAULT_PAGE);

export function useBannerListQuery() {
    const router = useRouter();
    const pathname = usePathname();
    const searchParams = useSearchParams();

    const page = pageSchema.parse(searchParams.get(PAGE_PARAM));

    const setPage = (next: number) => {
        const params = new URLSearchParams();
        if (next !== DEFAULT_PAGE) params.set(PAGE_PARAM, String(next));
        const qs = params.toString();
        router.push((qs ? `${pathname}?${qs}` : pathname) as Route);
    };

    return { page, setPage };
}