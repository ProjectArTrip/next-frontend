export const REVIEW_PAGE_SIZE_OPTIONS = [10, 50, 100] as const;
export type ReviewPageSize = (typeof REVIEW_PAGE_SIZE_OPTIONS)[number];