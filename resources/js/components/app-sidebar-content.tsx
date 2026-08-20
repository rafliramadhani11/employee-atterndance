import {
    SidebarContent,
    SidebarGroupContent,
    SidebarMenu,
    SidebarMenuButton,
    SidebarMenuItem,
    useSidebar,
} from "./ui/sidebar";
import { Link, usePage } from "@inertiajs/react";
import { sidebarNav } from "@/config/navigation";

export default function AppSidebarContent() {
    const { url } = usePage();
    const { isMobile, setOpenMobile } = useSidebar();

    const isLinkActive = (targetUrl: string) => {
        const cleanTarget = targetUrl.replace(/\/index$/, "");
        return url === targetUrl || url.startsWith(`${cleanTarget}/`);
    };

    return (
        <SidebarContent className="m-2">
            <SidebarGroupContent>
                <SidebarMenu className="space-y-1">
                    {sidebarNav.map((page) => (
                        <SidebarMenuItem key={page.name}>
                            <SidebarMenuButton
                                isActive={isLinkActive(page.url)}
                                render={
                                    <Link
                                        href={page.url}
                                        onClick={() => {
                                            if (isMobile) {
                                                setOpenMobile(false);
                                            }
                                        }}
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
        </SidebarContent>
    );
}
