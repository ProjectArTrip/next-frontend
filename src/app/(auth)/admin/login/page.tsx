import type { Metadata } from "next";
import { getTranslations } from "next-intl/server";
import { LoginScreen } from "@/widgets/admin-login-form/ui/login-screen";
import { parseSignInError } from "@/features/auth-login/lib/sign-in-error";

export async function generateMetadata(): Promise<Metadata> {
    const t = await getTranslations("page.login");
    return { title: t("title") };
}

export default async function AdminLoginPage({
    searchParams,
}: {
    searchParams: Promise<{ [key: string]: string | string[] | undefined }>;
}) {
    const { error } = await searchParams;
    return <LoginScreen signInError={parseSignInError(error)} />;
}