import type { ExhibitStatus } from "@/entities/exhibit/model/types";
import { apiClient } from "@/shared/api/client";
import { EXHIBIT_ENDPOINTS } from "@/entities/exhibit/api/endpoints";

export interface UpdateExhibitPayload {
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
    latitude: number | null;
    longitude: number | null;
    isDomestic: boolean;
    genres: string[];
    styles: string[];
}

export async function updateExhibit(
    exhibitId: number,
    payload: UpdateExhibitPayload,
): Promise<void> {
    await apiClient.put(EXHIBIT_ENDPOINTS.detail(exhibitId), { body: payload });
}

