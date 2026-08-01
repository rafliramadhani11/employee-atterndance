import {
    Barcode,
    BarcodeIcon,
    ChevronDown,
    Home,
    LogOut,
    Plus,
    QrCode,
    User,
    User2,
} from "lucide-react";
import { Button } from "./ui/button";
import {
    DropdownMenu,
    DropdownMenuContent,
    DropdownMenuGroup,
    DropdownMenuItem,
    DropdownMenuLabel,
    DropdownMenuTrigger,
} from "./ui/dropdown-menu";
import {
    Sidebar,
    SidebarContent,
    SidebarFooter,
    SidebarGroup,
    SidebarGroupAction,
    SidebarGroupContent,
    SidebarGroupLabel,
    SidebarHeader,
    SidebarMenu,
    SidebarMenuButton,
    SidebarMenuItem,
} from "./ui/sidebar";
import { usePage } from "@inertiajs/react";

export default function AppSidebar() {
    const page = usePage();

    return (
        <Sidebar variant="inset">
            <SidebarHeader className="m-2">
                <SidebarMenu>
                    <SidebarMenuItem className="flex items-center gap-3">
                        <QrCode /> Employee Attendance
                    </SidebarMenuItem>
                </SidebarMenu>
            </SidebarHeader>

            <SidebarContent>
                <SidebarGroup>
                    <SidebarGroupLabel>Application</SidebarGroupLabel>
                    <SidebarGroupContent>
                        <SidebarMenu>
                            <SidebarMenuItem>
                                <SidebarMenuButton asChild>
                                    <Home />
                                    <a href="#">Dashboard</a>
                                </SidebarMenuButton>
                            </SidebarMenuItem>
                        </SidebarMenu>
                    </SidebarGroupContent>
                </SidebarGroup>
            </SidebarContent>

            <SidebarFooter>
                <SidebarMenu>
                    <SidebarMenuItem>
                        <DropdownMenu>
                            <DropdownMenuTrigger asChild className="w-full">
                                <SidebarMenuButton>
                                    <User2 />
                                    <span>{page.props.auth.user?.name}</span>
                                    <ChevronDown className="ml-auto" />
                                </SidebarMenuButton>
                            </DropdownMenuTrigger>

                            <DropdownMenuContent className="w-[--radix-popper-anchor-width] min-w-58">
                                <DropdownMenuGroup>
                                    <DropdownMenuLabel>
                                        My Account
                                    </DropdownMenuLabel>
                                    <DropdownMenuItem>
                                        <User2 /> Profile
                                    </DropdownMenuItem>
                                    <DropdownMenuItem variant="destructive">
                                        <LogOut /> Logout
                                    </DropdownMenuItem>
                                </DropdownMenuGroup>
                            </DropdownMenuContent>
                        </DropdownMenu>
                    </SidebarMenuItem>
                </SidebarMenu>
            </SidebarFooter>
        </Sidebar>
    );
}
