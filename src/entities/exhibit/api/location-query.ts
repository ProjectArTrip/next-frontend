import { queryOptions } from "@tanstack/react-query";
import { getDomesticRegions } from "@/entities/exhibit/api/get-domestic-regions";

export const domesticRegionsQueryOptions = queryOptions({
    queryKey: ["domestic-regions"],
    queryFn: getDomesticRegions,
    staleTime: Infinity,
});