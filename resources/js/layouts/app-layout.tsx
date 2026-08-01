import { Toaster } from "@/components/ui/toast";
import AppSidebarLayout from "./app/app-sidebar-layout";

export default function AppLayout({ children }: { children: React.ReactNode }) {
    return (
        <AppSidebarLayout>
            {children}
            <Toaster />
        </AppSidebarLayout>
    );
}
