import { z } from "zod";
export const myProfileSchema = z.object({
    nickname: z.string(),
});

export type MyProfile = z.infer<typeof myProfileSchema>;
export type AdminRole = "ADMIN" | "VIEWER";

export interface AdminUser {
    id: number;
    loginId: string;
    name: string;
    role: AdminRole;
    createdAt: string;
}