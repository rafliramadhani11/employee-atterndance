import { ChevronsUpDown, LogOut, User2 } from "lucide-react";
import {
    DropdownMenu,
    DropdownMenuContent,
    DropdownMenuGroup,
    DropdownMenuItem,
    DropdownMenuLabel,
    DropdownMenuSeparator,
    DropdownMenuTrigger,
} from "./ui/dropdown-menu";
import {
    SidebarFooter,
    SidebarMenu,
    SidebarMenuButton,
    SidebarMenuItem,
    useSidebar,
} from "./ui/sidebar";
import { router, usePage } from "@inertiajs/react";
import { Avatar } from "./ui/avatar";
import { logout } from "@/routes/auth";
import { toast } from "./ui/toast";

export default function AppSidebarFooter() {
    const page = usePage();
    const { isMobile } = useSidebar();

    const handleLogout = () => {
        router.post(logout(), undefined, {
            onSuccess: () => {
                toast.add({
                    type: "success",
                    title: "You have been logged out. ",
                    description: "See you next time!",
                    priority: "high",
                });
            },
        });
    };

    return (
        <SidebarFooter>
            <SidebarMenu>
                <SidebarMenuItem>
                    <DropdownMenu>
                        <DropdownMenuTrigger
                            render={
                                <SidebarMenuButton
                                    size="lg"
                                    className="data-[state=open]:bg-sidebar-accent data-[state=open]:text-sidebar-accent-foreground"
                                >
                                    <div className="flex aspect-square size-8 items-center justify-center rounded-lg bg-sidebar-primary text-sidebar-primary-foreground">
                                        <User2 className="size-4" />
                                    </div>
                                    <div className="flex flex-col gap-0.5 leading-none group-data-[collapsible=icon]:hidden">
                                        <span className="font-medium">
                                            {page.props.auth.user?.name}
                                        </span>
                                    </div>
                                    <ChevronsUpDown className="ml-auto group-data-[collapsible=icon]:hidden" />
                                </SidebarMenuButton>
                            }
                        ></DropdownMenuTrigger>

                        <DropdownMenuContent
                            side={isMobile ? "bottom" : "top"}
                            align="end"
                            sideOffset={4}
                        >
                            <DropdownMenuGroup className="space-y-1">
                                <DropdownMenuLabel>
                                    My Account
                                </DropdownMenuLabel>
                                <DropdownMenuItem
                                    onClick={handleLogout}
                                    variant="destructive"
                                >
                                    <LogOut /> Logout
                                </DropdownMenuItem>
                            </DropdownMenuGroup>
                        </DropdownMenuContent>
                    </DropdownMenu>
                </SidebarMenuItem>
            </SidebarMenu>
        </SidebarFooter>
    );
}
