export const BANNER_ENDPOINTS = {
    list: "/admin/banners",
    create: "/admin/banners",
    update: (id: number) => `/admin/banners/${id}`,
    delete: (id: number) => `/admin/banners/${id}`,
    active: (id: number) => `/admin/banners/${id}/active`,
} as const;