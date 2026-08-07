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
import { Link, usePage } from "@inertiajs/react";
import { dashboard } from "@/routes";
import { index } from "@/routes/user";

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
            url: index.url(),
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
                                        <Link
                                            href={page.url}
                                            className="flex items-center gap-3"
                                        >
                                            {page.icon && (
                                                <page.icon className="size-4" />
                                            )}
                                            <span>{page.name}</span>
                                        </Link>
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
