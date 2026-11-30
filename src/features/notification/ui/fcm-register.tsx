"use client";

import { useFcmToken } from "@/features/notification/model/use-fcm-token";

export function FcmRegister() {
    useFcmToken(true);
    return null;
}