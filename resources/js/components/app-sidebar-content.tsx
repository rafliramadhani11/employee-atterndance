import { Home, Users } from "lucide-react";
import {
    SidebarContent,
    SidebarGroup,
    SidebarGroupContent,
    SidebarGroupLabel,
    SidebarMenu,
    SidebarMenuButton,
    SidebarMenuItem,
} from "./ui/sidebar";
import { usePage } from "@inertiajs/react";
import { dashboard } from "@/routes";

export default function AppSidebarContent() {
    const { url } = usePage();

    const pageList = [
        {
            icon: Home,
            name: "Dashboard",
            url: dashboard.url(),
        },
        {
            icon: Users,
            name: "Users",
            url: "#",
        },
    ];

    return (
        <SidebarContent>
            <SidebarGroup>
                <SidebarGroupLabel>Application</SidebarGroupLabel>
                <SidebarGroupContent>
                    <SidebarMenu className="space-y-1">
                        {pageList.map((page) => (
                            <SidebarMenuItem key={page.name}>
                                <SidebarMenuButton
                                    isActive={url === page.url}
                                    render={
                                        <div className="flex items-center gap-3">
                                            {page.icon && <page.icon />}
                                            <a href={page.url}>{page.name}</a>
                                        </div>
                                    }
                                />
                            </SidebarMenuItem>
                        ))}
                    </SidebarMenu>
                </SidebarGroupContent>
            </SidebarGroup>
        </SidebarContent>
    );
}
