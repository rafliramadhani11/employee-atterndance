import { dashboard } from "@/routes";
import { Home, LucideIcon, ShieldCheck, Users } from "lucide-react";
import { index as userIndex } from "@/routes/user";
import { index as roleIndex } from "@/routes/role";

export interface NavItem {
    name: string;
    url: string;
    icon?: LucideIcon;
}

export const sidebarNav: NavItem[] = [
    {
        icon: Home,
        name: "Dashboard",
        url: dashboard.url(),
    },
    {
        icon: Users,
        name: "Users",
        url: userIndex.url(),
    },
    {
        icon: ShieldCheck,
        name: "Roles",
        url: roleIndex.url(),
    },
];
