import { z } from "zod";
import { apiClient } from "@/shared/api/client";
import { EXHIBIT_ENDPOINTS } from "@/entities/exhibit/api/endpoints";

const sidoListSchema = z.object({
    sidos: z.array(z.object({ sido: z.string(), imageUrl: z.string().nullable() })),
});

export async function getDomesticRegions(): Promise<string[]> {
    const { sidos } = await apiClient.get(EXHIBIT_ENDPOINTS.sidos, { schema: sidoListSchema });
    return sidos.map((item) => item.sido);
}