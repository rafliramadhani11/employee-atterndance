import AppHeader from "@/components/app-header";
import UserTable from "@/components/app/user/user-table";
import { index } from "@/routes/user";
import { User } from "@/components/app/user/columns";
import { Home, Users } from "lucide-react";

export default function Index({ users }: { users: User[] }) {
    const pages = [
        {
            icon: Home,
            name: "Users",
            url: index.url(),
        },
    ];

    console.log(users);

    return (
        <>
            <AppHeader items={pages} />
            <main>
                <div className="flex flex-1 flex-col">
                    <div className="@container/main flex flex-1 flex-col gap-2">
                        <div className="flex flex-col gap-4 py-4 md:gap-6 md:py-6">
                            <div className="px-4 lg:px-6">
                                <UserTable data={users} />
                            </div>
                        </div>
                    </div>
                </div>
            </main>
        </>
    );
}
