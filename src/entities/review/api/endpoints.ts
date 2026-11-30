export const REVIEW_ENDPOINTS = {
    list: "/admin/reviews",
    detail: (id: number) => `/admin/reviews/${id}`,
    approve: (id: number) => `/admin/reviews/${id}/approve`,
    reject: (id: number) => `/admin/reviews/${id}/reject`,
    delete: (id: number) => `/admin/reviews/${id}`,
} as const;