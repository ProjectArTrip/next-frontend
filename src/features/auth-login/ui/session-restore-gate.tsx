"use client";

import type { ReactNode } from "react";
import { useRestoreSession } from "@/features/auth-login/model/use-restore-session";

interface SessionRestoreGateProps {
    children: ReactNode;
}

export function SessionRestoreGate({ children }: SessionRestoreGateProps) {
    const { isSignedOut } = useRestoreSession();
    return isSignedOut ? children : null;
}