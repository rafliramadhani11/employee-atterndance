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
import { Home, LucideIcon } from "lucide-react";
import { Button } from "./ui/button";
import DarkModeToggle from "./dark-mode-toggle";
import { Link, usePage } from "@inertiajs/react";
import React from "react";

export default function AppHeader({
    items,
}: {
    items: {
        icon?: LucideIcon;
        name: string;
        url: string;
    }[];
}) {
    const { url } = usePage();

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
                        {items.map((item, index) => {
                            const isCurrentPage = url === item.url;
                            const isLastItem = index === items.length - 1;

                            return (
                                <React.Fragment key={item.name}>
                                    <BreadcrumbItem>
                                        {isCurrentPage ? (
                                            <BreadcrumbPage className="flex items-center gap-2">
                                                {item.icon && (
                                                    <item.icon className="size-4" />
                                                )}
                                                {item.name}
                                            </BreadcrumbPage>
                                        ) : (
                                            <BreadcrumbLink
                                                render={
                                                    <Link
                                                        href={item.url}
                                                        className="flex items-center gap-2"
                                                    >
                                                        {item.icon && (
                                                            <item.icon className="size-4" />
                                                        )}
                                                        {item.name}
                                                    </Link>
                                                }
                                            />
                                        )}
                                    </BreadcrumbItem>
                                    {!isLastItem && <BreadcrumbSeparator />}
                                </React.Fragment>
                            );
                        })}
                    </BreadcrumbList>
                </Breadcrumb>

                <div className="ml-auto flex items-center -mr-1">
                    <DarkModeToggle />
                </div>
            </div>
        </header>
    );
}
