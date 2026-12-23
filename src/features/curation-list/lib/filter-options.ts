export const ACTIVE_FILTERS = ["on", "off"] as const;
export type ActiveFilter = (typeof ACTIVE_FILTERS)[number];
