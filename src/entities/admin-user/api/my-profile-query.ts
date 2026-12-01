import { queryOptions } from "@tanstack/react-query";
import { getMyProfile } from "@/entities/admin-user/api/get-my-profile";

export const myProfileQueryOptions = queryOptions({
    queryKey: ["admin-user", "me"],
    queryFn: ({ signal }) => getMyProfile(signal),
    staleTime: Infinity,
});