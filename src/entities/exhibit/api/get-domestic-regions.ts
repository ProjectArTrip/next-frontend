import { z } from "zod";
import { apiClient } from "@/shared/api/client";
import { EXHIBIT_ENDPOINTS } from "@/entities/exhibit/api/endpoints";

const regionListSchema = z.object({
    regions: z.array(z.object({ region: z.string(), imageUrl: z.string().nullable() })),
});

export async function getDomesticRegions(): Promise<string[]> {
    const { regions } = await apiClient.get(EXHIBIT_ENDPOINTS.regions, { schema: regionListSchema });
    return regions.map((item) => item.region);
}