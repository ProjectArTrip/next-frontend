import { apiClient } from "@/shared/api/client";
import { BANNER_ENDPOINTS } from "@/entities/banner/api/endpoints";
import { toBannerFormData } from "@/entities/banner/lib/to-banner-form-data";
import {
    createBannerResponseSchema,
    type BannerDraft,
    type CreateBannerResponse,
} from "@/entities/banner/model/types";

export function createBanner(draft: BannerDraft): Promise<CreateBannerResponse> {
    return apiClient.post(BANNER_ENDPOINTS.create, {
        body: toBannerFormData(draft),
        schema: createBannerResponseSchema,
    });
}