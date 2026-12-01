export const CURATION_ENDPOINTS = {
    list: "/admin/curations",
    detail: (id: number) => `/admin/curations/${id}`,
    create: "/admin/curations",
    update: (id: number) => `/admin/curations/${id}`,
    delete: (id: number) => `/admin/curations/${id}`,
} as const;