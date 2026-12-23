import { apiClient } from "@/shared/api/client";
import { EXHIBIT_ENDPOINTS } from "@/entities/exhibit/api/endpoints";
import {
    exhibitListSchema,
    type ExhibitListResponse,
    type ExhibitSortField,
    type ExhibitStatus,
} from "@/entities/exhibit/model/types";
import type { SortDirection } from "@/shared/api/types";

export interface GetExhibitsParams {
    page?: number;
    size?: number;
    sort?: ExhibitSortField;
    direction?: SortDirection;
    keyword?: string;
    status?: ExhibitStatus[];
    country?: string;
    region?: string;
    genre?: string[];
    startDate?: string;
    endDate?: string;
}

const DEFAULT_PAGE_SIZE = 20;

const nonEmpty = <T>(arr: T[] | undefined): T[] | undefined =>
    arr && arr.length > 0 ? arr : undefined;

export function getExhibits(
    params: GetExhibitsParams = {},
    signal?: AbortSignal,
): Promise<ExhibitListResponse> {
    return apiClient.get(EXHIBIT_ENDPOINTS.list, {
        query: {
            page: (params.page ?? 1) - 1,
            size: params.size ?? DEFAULT_PAGE_SIZE,
            sort: params.sort,
            direction: params.direction,
            keyword: params.keyword,
            status: nonEmpty(params.status),
            country: params.country,
            region: params.region,
            genre: nonEmpty(params.genre),
            startDate: params.startDate,
            endDate: params.endDate,
        },
        schema: exhibitListSchema,
        signal,
    });
}
