import AppHeader from "@/components/app-header";
import { columns, Role } from "@/components/data-table/roles/column";
import { DataTable } from "@/components/data-table/roles/data-table";
import { index } from "@/routes/role";
import { Home } from "lucide-react";

interface IndexProps {
    roles: Role[];
}

export default function Index({ roles = [] }: IndexProps) {
    const pages = [
        {
            icon: Home,
            name: "Roles",
            url: index.url(),
        },
    ];

    return (
        <>
            <AppHeader items={pages} />

            <main className="flex-1 p-4 lg:p-6">
                <DataTable columns={columns} data={roles} />
            </main>
        </>
    );
}
