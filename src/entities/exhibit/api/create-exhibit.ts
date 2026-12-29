import { ExhibitStatus } from "@/entities/exhibit/model/types";
import { apiClient } from "@/shared/api/client";
import { EXHIBIT_ENDPOINTS } from "@/entities/exhibit/api/endpoints";

export interface CreateExhibitPayload {
    title: string;
    description: string;
    posterUrl: string;
    ticketUrl: string;
    startDate: string | null;
    endDate: string | null;
    status: ExhibitStatus;
    exhibitHallName: string;
    region: string;
    city: string;
    address: string;
    openingHours: string;
    phone: string;
    latitude: number;
    longitude: number;
    genres: string[];
    styles: string[];
    exhibitReportId?: number;
}

export async function createExhibit(payload: CreateExhibitPayload): Promise<void> {
    await apiClient.post(EXHIBIT_ENDPOINTS.list, { body: payload });
}