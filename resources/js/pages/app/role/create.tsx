import AppHeader from "@/components/app-header";
import { create, index } from "@/routes/role";
import { Home } from "lucide-react";

export default function Create() {
    const pages = [
        {
            icon: Home,
            name: "Roles",
            url: index.url(),
        },
        {
            name: "Create",
            url: create.url(),
        },
    ];

    return (
        <>
            <AppHeader items={pages} />

            <main className="flex-1 p-4 lg:p-6">THis is creaTE ROLE PAGE</main>
        </>
    );
}
