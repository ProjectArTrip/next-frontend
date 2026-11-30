"use client";

import { useEffect } from "react";
import { useMutation } from "@tanstack/react-query";
import { reissueSession } from "@/shared/api/client";
import { ADMIN_HOME_PATH } from "@/shared/config/auth";

export function useRestoreSession() {
    const { mutate, data: restored } = useMutation({
        mutationFn: reissueSession,
        onSuccess: (isRestored) => {
            if (isRestored) window.location.replace(ADMIN_HOME_PATH);
        },
    });

    useEffect(() => {
        mutate();
    }, [mutate]);

    return { isSignedOut: restored === false };
}