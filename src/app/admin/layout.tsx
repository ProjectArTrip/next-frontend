import { AdminSidebar } from "@/widgets/admin-sidebar/ui/admin-sidebar";
import { FcmRegister } from "@/features/notification/ui/fcm-register";
import { AdminHeader } from "@/widgets/admin-header/ui/admin-header";

export default function AdminLayout({
    children,
}: {
    children: React.ReactNode;
}) {
    return (
        <div className="flex min-h-screen">
            <FcmRegister />
            <AdminSidebar />
            <div className="flex min-w-0 flex-1 flex-col">
                <AdminHeader />
                <main className="flex-1 overflow-y-auto bg-sub-light-gray">
                    {children}
                </main>
            </div>
        </div>
    );
}