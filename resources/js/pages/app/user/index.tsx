import AppHeader from "@/components/app-header";
import { columns, User } from "@/components/data-table/users/column";
import { DataTable } from "@/components/data-table/users/data-table";
import { index } from "@/routes/user";
import { usePage } from "@inertiajs/react";
import { Home } from "lucide-react";

interface IndexProps {
    users: User[];
}


export default function Index({ users }: IndexProps) {
    const pages = [
        {
            icon: Home,
            name: "Users",
            url: index.url(),
        },
    ];

    return (
        <>
            <AppHeader items={pages} />
            <main>
                <div className="flex flex-1 flex-col">
                    <div className="@container/main flex flex-1 flex-col gap-2">
                        <div className="flex flex-col gap-4 py-4 md:gap-6 md:py-6">
                            <div className="px-4 lg:px-6">
                                <DataTable columns={columns} data={users} />
                            </div>
                        </div>
                    </div>
                </div>
            </main>
        </>
    );
}
