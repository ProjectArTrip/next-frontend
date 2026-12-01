"use client";

import { useMutation } from "@tanstack/react-query";
import { signOut } from "@/entities/admin-user/api/sign-out";
import { LOGIN_PATH } from "@/shared/config/auth";

export function useSignOut() {
    return useMutation({
        mutationFn: signOut,
        onSuccess: () => {
            window.location.href = LOGIN_PATH;
        },
    });
}