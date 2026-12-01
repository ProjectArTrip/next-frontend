"use client";

import { useMutation, useQueryClient } from "@tanstack/react-query";
import { approveArtistRequest } from "@/entities/artist-request/api/approve-artist-request";
import { rejectArtistRequest } from "@/entities/artist-request/api/reject-artist-request";

export function useApproveArtistRequest() {
    const queryClient = useQueryClient();
    return useMutation({
        mutationFn: (requestId: number) => approveArtistRequest(requestId),
        onSuccess: () => queryClient.invalidateQueries({ queryKey: ["artist-requests"] }),
    });
}

export function useRejectArtistRequest() {
    const queryClient = useQueryClient();
    return useMutation({
        mutationFn: (vars: { requestId: number; reason: string }) =>
            rejectArtistRequest(vars.requestId, vars.reason),
        onSuccess: () => queryClient.invalidateQueries({ queryKey: ["artist-requests"] }),
    });
}