import { queryOptions } from "@tanstack/react-query";
import { getExhibitDetail } from "@/entities/exhibit/api/get-exhibit-detail";

export const exhibitDetailQueryOptions = (exhibitId: number) =>
    queryOptions({
        queryKey: ["exhibit", exhibitId],
        queryFn: () => getExhibitDetail(exhibitId),
        staleTime: 30 * 1000,
    });
