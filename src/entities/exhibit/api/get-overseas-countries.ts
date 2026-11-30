import { z } from "zod";
import { apiClient } from "@/shared/api/client";
import { EXHIBIT_ENDPOINTS } from "@/entities/exhibit/api/endpoints";

const countryListSchema = z.object({
    countries: z.array(z.object({ countryCode: z.string(), name: z.string() })),
});

export async function getOverseasCountries(): Promise<string[]> {
    const { countries } = await apiClient.get(EXHIBIT_ENDPOINTS.countries, { schema: countryListSchema });
    return countries.map((country) => country.name);
}
