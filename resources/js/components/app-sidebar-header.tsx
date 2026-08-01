import { QrCode } from "lucide-react";
import { SidebarHeader, SidebarMenu, SidebarMenuItem } from "./ui/sidebar";

export default function AppSidebarHeader() {
    return (
        <SidebarHeader className="m-2">
            <SidebarMenu>
                <SidebarMenuItem className="flex items-center gap-3">
                    <QrCode /> Employee Attendance
                </SidebarMenuItem>
            </SidebarMenu>
        </SidebarHeader>
    );
}
