import type { Metadata } from "next";
import { LoginScreen } from "@/widgets/admin-login-form/ui/login-screen";
import { parseSignInError } from "@/features/auth-login/lib/sign-in-error";

export const metadata: Metadata = {
    title: "관리자 로그인 - ArtTrip",
}

export default async function AdminLoginPage({
    searchParams,
}: {
    searchParams: Promise<{ [key: string]: string | string[] | undefined }>;
}) {
    const { error } = await searchParams;
    return <LoginScreen signInError={parseSignInError(error)} />;
}