export const ARTIST_REQUEST_ENDPOINTS = {
    list: "/admin/artistRequests",
    approve: (id: number) => `/admin/artistRequests/${id}/approve`,
    reject: (id: number) => `/admin/artistRequests/${id}/reject`,
    detail: (id: number) => `/admin/artistRequests/${id}`,
} as const;