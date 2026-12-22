export const PAGE_SIZE_ALL = 99999;
export const PAGE_SIZE_OPTIONS = [30, 50, 100, PAGE_SIZE_ALL] as const;
export type PageSize = (typeof PAGE_SIZE_OPTIONS)[number];
