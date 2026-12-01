import { queryOptions } from "@tanstack/react-query";
import { getKeywords } from "@/entities/keyword/api/get-keywords";

export const keywordsQueryOptions = queryOptions({
    queryKey: ["keywords"],
    queryFn: ({ signal }) => getKeywords(signal),
    staleTime: Infinity,
});