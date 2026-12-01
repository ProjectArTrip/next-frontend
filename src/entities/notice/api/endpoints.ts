export const NOTICE_ENDPOINTS = {
    list: "/admin/notices",
    create: "/admin/notices",
    update: (id: number) => `/admin/notices/${id}`,
    delete: (id: number) => `/admin/notices/${id}`,
} as const;