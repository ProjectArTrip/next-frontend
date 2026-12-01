"use client";

import { useEffect } from "react";
import { getFirebaseMessaging } from "@/lib/firebase";

export function useFcmToken(enabled: boolean) {
    useEffect(() => {
        if (!enabled) return;

        let unsubscribe: (() => void) | undefined;

        const register = async () => {
            try {
                const messaging = await getFirebaseMessaging();
                if (!messaging) return;

                const permission = await Notification.requestPermission();
                if (permission !== "granted") return;

                const { getToken, onMessage } = await import("firebase/messaging");

                const token = await getToken(messaging, {
                    vapidKey: process.env.NEXT_PUBLIC_FIREBASE_VAPID_KEY,
                });
                if (!token) return;

                unsubscribe = onMessage(messaging, (payload) => {
                    console.log("[FCM] foreground message:", payload);
                    new Notification(payload.notification?.title ?? "알림", {
                        body: payload.notification?.body ?? "",
                    });
                });
            } catch (e) {
                console.error("[FCM] 등록 실패:", e);
            }
        };

        register();

        return () => unsubscribe?.();
    }, [enabled]);
}