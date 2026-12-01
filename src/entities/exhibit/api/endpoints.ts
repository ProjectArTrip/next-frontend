export const EXHIBIT_ENDPOINTS = {
    list: "/admin/exhibits",
    detail: (id: number) => `/admin/exhibits/${id}`,
    delete: (id: number) => `/admin/exhibits/${id}`,
    importTemplate: "/admin/exhibits/import/template",
    importPreview: "/admin/exhibits/import/preview",
    import: "/admin/exhibits/import",
    countries: "/exhibits/countries",
    regions: "/exhibits/regions",
    openDataPreview: "/admin/exhibits/opendata/preview",
} as const;