import { Sidebar } from "./ui/sidebar";
import AppSidebarHeader from "./app-sidebar-header";
import AppSidebarContent from "./app-sidebar-content";
import AppSidebarFooter from "./app-sidebar-footer";

export default function AppSidebar() {
    return (
        <Sidebar variant="inset" collapsible="icon">
            <AppSidebarHeader />

            <AppSidebarContent />

            <AppSidebarFooter />
        </Sidebar>
    );
}
