import { QrCode } from "lucide-react";
import { SidebarHeader, SidebarMenu, SidebarMenuItem } from "./ui/sidebar";

export default function AppSidebarHeader() {
    return (
        <SidebarHeader className="m-2">
            <SidebarMenu>
                <SidebarMenuItem className="flex items-center gap-3">
                    <QrCode className="size-5 shrink-0" />
                    <span className="truncate font-semibold group-data-[collapsible=icon]:hidden">
                        Employee Attendance
                    </span>
                </SidebarMenuItem>
            </SidebarMenu>
        </SidebarHeader>
    );
}
