const KST_OFFSET = "+09:00";
const KST_OFFSET_MS = 9 * 60 * 60 * 1000;

export const toVisibleFrom = (date: string) => `${date}T00:00:00${KST_OFFSET}`;
export const toVisibleTo = (date: string) => `${date}T23:59:59${KST_OFFSET}`;

export const toKstDate = (iso: string) =>
    new Date(new Date(iso).getTime() + KST_OFFSET_MS).toISOString().slice(0, 10);