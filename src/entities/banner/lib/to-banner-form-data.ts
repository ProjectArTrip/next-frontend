import type { BannerDraft } from "@/entities/banner/model/types";

export function toBannerFormData(draft: BannerDraft): FormData {
    const formData = new FormData();
    formData.append("title", draft.title);
    formData.append("image", draft.image);
    formData.append("exhibitId", String(draft.exhibitId));
    formData.append("displayOrder", String(draft.displayOrder));
    formData.append("active", String(draft.active));
    formData.append("visibleFrom", draft.visibleFrom);
    formData.append("visibleTo", draft.visibleTo);
    return formData;
}