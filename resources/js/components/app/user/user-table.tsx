import { User, columns } from "./columns";
import { DataTable } from "./data-table";

export default function UserTable({ data }: { data: User[] }) {
    return (
        <div className="container mx-auto">
            <DataTable columns={columns} data={data} />
        </div>
    );
}
