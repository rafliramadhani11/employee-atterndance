import { Toaster } from "@/components/ui/toast";
import AppSidebarLayout from "./app/app-sidebar-layout";
import { ThemeProvider } from "@/components/theme-provider";

export default function AppLayout({ children }: { children: React.ReactNode }) {
    return (
        <ThemeProvider>
            <AppSidebarLayout>
                {children}
                <Toaster />
            </AppSidebarLayout>
        </ThemeProvider>
    );
}
