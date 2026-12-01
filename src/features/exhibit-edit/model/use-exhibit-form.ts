"use client";

import type { UpdateExhibitPayload } from "@/entities/exhibit/api/update-exhibit";
import type { ExhibitDetail, ExhibitStatus } from "@/entities/exhibit/model/types";
import { useState } from "react";

const DEFAULT_URL = "https://...xn--2o2b/";

export interface ExhibitFormState {
    title: string;
    description: string;
    posterUrl: string;
    ticketUrl: string;
    startDate: string;
    endDate: string;
    status: ExhibitStatus;
    exhibitHallName: string;
    country: string;
    region: string;
    address: string;
    openingHours: string;
    phone: string;
    latitude: string;
    longitude: string;
    isDomestic: boolean;
    genres: string[];
    styles: string[];
}

const toFormState = (detail: ExhibitDetail): ExhibitFormState => ({
    title: detail.title ?? "",
    description: detail.description ?? "",
    posterUrl: detail.posterUrl ?? "",
    ticketUrl: detail.ticketUrl ?? "",
    startDate: detail.startDate ?? "",
    endDate: detail.endDate ?? "",
    status: detail.status,
    exhibitHallName: detail.exhibitHallName ?? "",
    country: detail.country ?? "",
    region: detail.region ?? "",
    address: detail.address ?? "",
    openingHours: detail.openingHours ?? "",
    phone: detail.phone ?? "",
    latitude: detail.latitude != null ? String(detail.latitude) : "",
    longitude: detail.longitude != null ? String(detail.longitude) : "",
    isDomestic: detail.isDomestic,
    genres: detail.genres ?? [],
    styles: detail.styles ?? [],
})

export function useExhibitForm(initial: ExhibitDetail) {
    const [form, setForm] = useState<ExhibitFormState>(() => toFormState(initial));
    const [initialSnapshot] = useState(() => toFormState(initial));

    const setField = <K extends keyof ExhibitFormState>(
        key: K,
        value: ExhibitFormState[K],
    ) => {
        setForm((prev) => ({ ...prev, [key]: value }));
    };

    const isDirty = JSON.stringify(form) !== JSON.stringify(initialSnapshot);

    return { form, setField, setForm, isDirty };
}

const REQUIRED_FIELDS: (keyof ExhibitFormState)[] = [
    "title",
    "status",
    "exhibitHallName",
    "country",
];

export function isFormValid(form: ExhibitFormState): boolean {
    return REQUIRED_FIELDS.every((key) => {
        const value = form[key];
        return typeof value === "string" ? value.trim().length > 0 : value !== null && value !== undefined;
    });
}

const toNullableNumber = (raw: string): number | null => {
    const trimmed = raw.trim();
    if (trimmed === "") return null;
    const parsed = Number(trimmed);
    return Number.isFinite(parsed) ? parsed : null;
}

export function toUpdatePayload(form: ExhibitFormState): UpdateExhibitPayload {
    return {
        title: form.title.trim(),
        description: form.description,
        posterUrl: form.posterUrl || DEFAULT_URL,
        ticketUrl: form.ticketUrl || DEFAULT_URL,
        startDate: form.startDate,
        endDate: form.endDate,
        status: form.status,
        exhibitHallName: form.exhibitHallName.trim(),
        country: form.country.trim(),
        region: form.region,
        address: form.address,
        openingHours: form.openingHours,
        phone: form.phone,
        latitude: toNullableNumber(form.latitude),
        longitude: toNullableNumber(form.longitude),
        isDomestic: form.isDomestic,
        genres: form.genres,
        styles: form.styles,
    };
}