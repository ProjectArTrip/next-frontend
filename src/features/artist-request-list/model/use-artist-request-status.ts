"use client";

import { usePathname, useRouter, useSearchParams } from "next/navigation";
import type { Route } from "next";
import { z } from "zod";
import { ARTIST_REQUEST_STATUSES, type ArtistRequestStatus } from "@/entities/artist-request/model/types";

const STATUS_PARAM = "status";
const statusSchema = z.enum(ARTIST_REQUEST_STATUSES);

export function useArtistRequestStatus() {
    const router = useRouter();
    const pathname = usePathname();
    const searchParams = useSearchParams();

    const status = statusSchema.safeParse(searchParams.get(STATUS_PARAM)).data;

    const setStatus = (next: ArtistRequestStatus | undefined) => {
        const params = new URLSearchParams(searchParams.toString());
        if (next) params.set(STATUS_PARAM, next);
        else params.delete(STATUS_PARAM);
        const query = params.toString();
        router.push((query ? `${pathname}?${query}` : pathname) as Route);
    };

    return { status, setStatus };
}
