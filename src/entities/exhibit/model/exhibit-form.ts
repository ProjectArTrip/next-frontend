import type { ExhibitStatus } from "@/entities/exhibit/model/types";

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
