import { apiClient } from "@/shared/api/client";
import { BANNER_ENDPOINTS } from "@/entities/banner/api/endpoints";
import { toBannerFormData } from "@/entities/banner/lib/to-banner-form-data";
import type { BannerDraft } from "@/entities/banner/model/types";

export async function updateBanner(bannerId: number, draft: BannerDraft): Promise<void> {
    await apiClient.put(BANNER_ENDPOINTS.update(bannerId), { body: toBannerFormData(draft) });
}