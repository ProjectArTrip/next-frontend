import { queryOptions } from "@tanstack/react-query";
import { getOverseasCountries } from "@/entities/exhibit/api/get-overseas-countries";
import { getDomesticRegions } from "@/entities/exhibit/api/get-domestic-regions";

export const overseasCountriesQueryOptions = queryOptions({
    queryKey: ["overseas-countries"],
    queryFn: getOverseasCountries,
    staleTime: Infinity,
});

export const domesticRegionsQueryOptions = queryOptions({
    queryKey: ["domestic-regions"],
    queryFn: getDomesticRegions,
    staleTime: Infinity,
});