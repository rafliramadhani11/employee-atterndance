import AppHeader from "@/components/app-header";
import { dashboard } from "@/routes";
import { Home } from "lucide-react";

export default function Dashbaord() {
    const pages = [
        {
            icon: Home,
            name: "Dashboard",
            url: dashboard.url(),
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
                                This is Dashbaord page
                            </div>
                        </div>
                    </div>
                </div>
            </main>
        </>
    );
}
