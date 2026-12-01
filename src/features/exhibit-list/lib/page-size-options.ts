export const PAGE_SIZE_ALL = 99999;
export const PAGE_SIZE_OPTIONS = [30, 50, 100, PAGE_SIZE_ALL] as const;
export type PageSize = (typeof PAGE_SIZE_OPTIONS)[number];

export const PAGE_SIZE_LABELS: Record<PageSize, string> = {
    30: "30개 씩 보기",
    50: "50개 씩 보기",
    100: "100개 씩 보기",
    [PAGE_SIZE_ALL]: "전체 보기"
}