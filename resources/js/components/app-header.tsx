import { dashboard } from "@/routes";
import {
    Breadcrumb,
    BreadcrumbItem,
    BreadcrumbLink,
    BreadcrumbList,
    BreadcrumbPage,
    BreadcrumbSeparator,
} from "./ui/breadcrumb";
import { Separator } from "./ui/separator";
import { SidebarTrigger } from "./ui/sidebar";
import { Home } from "lucide-react";
import { Button } from "./ui/button";
import DarkModeToggle from "./dark-mode-toggle";
import { Link } from "@inertiajs/react";

export default function AppHeader({
    items,
}: {
    items: {
        name: string;
        url: string;
    }[];
}) {
    return (
        <header className="flex h-12 shrink-0 items-center gap-2 border-b ">
            <div className="flex w-full items-center gap-1 px-4 lg:gap-2 lg:px-4">
                <SidebarTrigger className="-ml-1" />
                <Separator
                    orientation="vertical"
                    className="mx-2 data-[orientation=vertical]:h-6"
                />
                <Breadcrumb>
                    <BreadcrumbList>
                        {/* HOME */}
                        <BreadcrumbItem>
                            <Link
                                href={dashboard.url()}
                                className="flex items-center gap-3 transition-colors hover:text-foreground"
                            >
                                <Home className="size-4" />
                                Home
                            </Link>
                        </BreadcrumbItem>

                        <BreadcrumbSeparator />

                        {/* BREADCRUMB PAGE LIST */}
                        {items.map((item) => (
                            <BreadcrumbItem key={item.name}>
                                <BreadcrumbPage>{item.name}</BreadcrumbPage>
                            </BreadcrumbItem>
                        ))}
                    </BreadcrumbList>
                </Breadcrumb>

                <div className="ml-auto flex items-center -mr-1">
                    <DarkModeToggle />
                </div>
            </div>
        </header>
    );
}
